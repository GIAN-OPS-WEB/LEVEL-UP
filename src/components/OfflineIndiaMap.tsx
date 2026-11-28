import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { geoCentroid, geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { FeatureCollection, Geometry } from 'geojson';
import type { Topology, GeometryCollection } from 'topojson-specification';
import indiaTopoJson from '../data/geo/india.topo.json';
import {
  ArrowUpRight,
  Check,
  Clock,
  Compass,
  Copy,
  Info,
  Layers,
  MapPin,
  Minus,
  Navigation,
  Phone,
  Plus,
  RotateCcw,
  Route,
  Search,
  X,
} from 'lucide-react';
import { Article, ChhattisgarhDivision, IndiaPlace, PlaceKind } from '../types/guide';
import { CATEGORY_MAP } from '../data/categories';
import { INDIA_PLACES, PLACE_KIND_META } from '../data/indiaPlaces';
import {
  CG_ALL_33_DISTRICTS,
  CG_DIVISIONS,
  CG_HIGHWAYS,
  CG_NEIGHBOR_STATES,
  CG_RIVERS,
  CG_TOPO_DISTRICT_META,
} from '../data/chhattisgarhGeoDetails';
import { Language } from '../hooks/useLanguage';
import { UI_HI } from '../data/translations/uiHi';
import {
  getLocalizedArticle,
  getLocalizedCategoryName,
  getLocalizedPlaceKindLabel,
} from '../utils/localize';

interface OfflineIndiaMapProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  language: Language;
  initialPlaceId?: string | null;
}

const MAP_WIDTH = 900;
const MAP_HEIGHT = 820;

interface FocusPreset {
  id: string;
  label: string;
  labelHi: string;
  lon?: number;
  lat?: number;
  zoom: number;
  isChhattisgarhRegion?: boolean;
}

const FOCUS_PRESETS: FocusPreset[] = [
  { id: 'all-india', label: 'All India', labelHi: 'संपूर्ण भारत', zoom: 1 },
  {
    id: 'chhattisgarh',
    label: 'Chhattisgarh (Full State)',
    labelHi: 'छत्तीसगढ़ (संपूर्ण राज्य)',
    lon: 82.1,
    lat: 21.15,
    zoom: 3.7,
    isChhattisgarhRegion: true,
  },
  {
    id: 'cg-central',
    label: 'Raipur–Bhilai–Bilaspur',
    labelHi: 'रायपुर–भिलाई–बिलासपुर',
    lon: 81.75,
    lat: 21.55,
    zoom: 7.4,
    isChhattisgarhRegion: true,
  },
  {
    id: 'cg-bastar',
    label: 'Bastar (South CG)',
    labelHi: 'बस्तर (दक्षिण छ.ग.)',
    lon: 81.55,
    lat: 19.1,
    zoom: 6.0,
    isChhattisgarhRegion: true,
  },
  {
    id: 'cg-north',
    label: 'Surguja (North CG)',
    labelHi: 'सरगुजा (उत्तर छ.ग.)',
    lon: 83.0,
    lat: 23.0,
    zoom: 6.0,
    isChhattisgarhRegion: true,
  },
  { id: 'north-delhi', label: 'Delhi NCR & North', labelHi: 'दिल्ली NCR व उत्तर', lon: 77.2, lat: 28.6, zoom: 3.2 },
  { id: 'west-maharashtra', label: 'West India', labelHi: 'पश्चिम भारत', lon: 74.0, lat: 20.0, zoom: 2.8 },
  { id: 'south-india', label: 'South India', labelHi: 'दक्षिण भारत', lon: 78.0, lat: 13.0, zoom: 2.8 },
];

export function OfflineIndiaMap({
  articles,
  onSelectArticle,
  language,
  initialPlaceId,
}: OfflineIndiaMapProps) {
  const [kindFilter, setKindFilter] = useState<PlaceKind | 'all'>('all');
  const [stateScope, setStateScope] = useState<'all' | 'chhattisgarh'>('all');
  const [cgDivisionFilter, setCgDivisionFilter] = useState<ChhattisgarhDivision | 'all'>('all');
  const [cgDistrictFilter, setCgDistrictFilter] = useState<string>('all');
  const [showHighways, setShowHighways] = useState(true);
  const [showRivers, setShowRivers] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [inspectedDistrictTopo, setInspectedDistrictTopo] = useState<string | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const [directoryQuery, setDirectoryQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(24);
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>(
    initialPlaceId || 'cg-aiims-raipur'
  );
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const {
    statePaths,
    cgDistrictPaths,
    otherDistrictPaths,
    cgHighwayLines,
    cgRiverLines,
    cgNeighborLabels,
    projection,
  } = useMemo(() => {
    const topology = indiaTopoJson as unknown as Topology<{
      states: GeometryCollection<{ st_nm: string; st_code?: string }>;
      districts: GeometryCollection<{ district: string; st_nm: string; dt_code?: string }>;
    }>;

    const statesGeo = feature(
      topology,
      topology.objects.states
    ) as unknown as FeatureCollection<Geometry, { st_nm: string; st_code?: string }>;

    const districtsGeo = feature(
      topology,
      topology.objects.districts
    ) as unknown as FeatureCollection<Geometry, { district: string; st_nm: string; dt_code?: string }>;

    const proj = geoMercator().fitExtent(
      [
        [24, 20],
        [MAP_WIDTH - 24, MAP_HEIGHT - 20],
      ],
      statesGeo
    );

    const pathGenerator = geoPath(proj);

    const states = statesGeo.features.map((feat, idx) => ({
      id: `${feat.properties?.st_nm || 'state'}-${idx}`,
      name: feat.properties?.st_nm || '',
      isChhattisgarh: feat.properties?.st_nm === 'Chhattisgarh',
      d: pathGenerator(feat) || '',
    }));

    const cgDistricts: {
      id: string;
      name: string;
      d: string;
      cx: number;
      cy: number;
    }[] = [];
    const otherDistricts: { id: string; d: string }[] = [];

    districtsGeo.features.forEach((feat, idx) => {
      const d = pathGenerator(feat) || '';
      if (!d) return;
      if (feat.properties?.st_nm === 'Chhattisgarh') {
        const centroid = geoCentroid(feat);
        const projected = proj(centroid);
        cgDistricts.push({
          id: `cg-d-${idx}`,
          name: feat.properties?.district || '',
          d,
          cx: projected ? projected[0] : 0,
          cy: projected ? projected[1] : 0,
        });
      } else {
        otherDistricts.push({
          id: `in-d-${idx}`,
          d,
        });
      }
    });

    const highways = CG_HIGHWAYS.map((hw) => {
      const pts = hw.coordinates
        .map((c) => proj(c))
        .filter((p): p is [number, number] => p !== null);
      const labelPt = proj(hw.labelCoord);
      return {
        ...hw,
        pointsAttr: pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' '),
        lx: labelPt ? labelPt[0] : 0,
        ly: labelPt ? labelPt[1] : 0,
      };
    });

    const rivers = CG_RIVERS.map((rv) => {
      const pts = rv.coordinates
        .map((c) => proj(c))
        .filter((p): p is [number, number] => p !== null);
      const labelPt = proj(rv.labelCoord);
      return {
        ...rv,
        pointsAttr: pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' '),
        lx: labelPt ? labelPt[0] : 0,
        ly: labelPt ? labelPt[1] : 0,
      };
    });

    const neighborLabels = CG_NEIGHBOR_STATES.map((st) => {
      const pt = proj([st.lon, st.lat]);
      return {
        ...st,
        x: pt ? pt[0] : 0,
        y: pt ? pt[1] : 0,
      };
    });

    return {
      statePaths: states,
      cgDistrictPaths: cgDistricts,
      otherDistrictPaths: otherDistricts,
      cgHighwayLines: highways,
      cgRiverLines: rivers,
      cgNeighborLabels: neighborLabels,
      projection: proj,
    };
  }, []);

  const chhattisgarhPlaces = useMemo(
    () => INDIA_PLACES.filter((p) => p.isChhattisgarh),
    []
  );

  const chhattisgarhCount = chhattisgarhPlaces.length;

  const districtCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    chhattisgarhPlaces.forEach((p) => {
      counts[p.district] = (counts[p.district] || 0) + 1;
    });
    return counts;
  }, [chhattisgarhPlaces]);

  const availableCgDistricts = useMemo(() => {
    return CG_ALL_33_DISTRICTS.filter(
      (d) => cgDivisionFilter === 'all' || d.division === cgDivisionFilter
    );
  }, [cgDivisionFilter]);

  const mapPlaces = useMemo(() => {
    return INDIA_PLACES.filter((place) => {
      if (kindFilter !== 'all' && place.kind !== kindFilter) return false;
      if (stateScope === 'chhattisgarh' && !place.isChhattisgarh) return false;
      if (cgDivisionFilter !== 'all') {
        if (!place.isChhattisgarh || place.division !== cgDivisionFilter) return false;
      }
      if (cgDistrictFilter !== 'all') {
        if (!place.isChhattisgarh || place.district !== cgDistrictFilter) return false;
      }
      return true;
    });
  }, [cgDistrictFilter, cgDivisionFilter, kindFilter, stateScope]);

  const projectedPlaces = useMemo(() => {
    return mapPlaces
      .map((place) => {
        const coords = projection([place.lon, place.lat]);
        if (!coords) return null;
        return {
          place,
          x: coords[0],
          y: coords[1],
        };
      })
      .filter((item): item is { place: IndiaPlace; x: number; y: number } => item !== null);
  }, [mapPlaces, projection]);

  const directoryMatches = useMemo(() => {
    const q = directoryQuery.trim().toLowerCase();
    const filtered = mapPlaces.filter((place) => {
      if (!q) return true;
      const servicesText = place.services ? place.services.join(' ') : '';
      return (
        place.name.toLowerCase().includes(q) ||
        place.city.toLowerCase().includes(q) ||
        place.district.toLowerCase().includes(q) ||
        (place.division ?? '').toLowerCase().includes(q) ||
        place.state.toLowerCase().includes(q) ||
        place.kindLabel.toLowerCase().includes(q) ||
        (place.highway ?? '').toLowerCase().includes(q) ||
        (place.nearestLandmark ?? '').toLowerCase().includes(q) ||
        servicesText.toLowerCase().includes(q)
      );
    });

    return [...filtered].sort((a, b) => {
      if (Boolean(a.isChhattisgarh) !== Boolean(b.isChhattisgarh)) {
        return a.isChhattisgarh ? -1 : 1;
      }
      if (Boolean(a.isFeatured) !== Boolean(b.isFeatured)) {
        return a.isFeatured ? -1 : 1;
      }
      return a.name.localeCompare(b.name);
    });
  }, [directoryQuery, mapPlaces]);

  const selectedPlace = useMemo(() => {
    const found = INDIA_PLACES.find((p) => p.id === selectedPlaceId);
    return found ?? mapPlaces[0] ?? INDIA_PLACES[0];
  }, [mapPlaces, selectedPlaceId]);

  const linkedArticles = useMemo(() => {
    return selectedPlace.articleIds
      .map((id) => articles.find((a) => a.id === id))
      .filter((a): a is Article => Boolean(a));
  }, [articles, selectedPlace]);

  const clampPan = useCallback((nextX: number, nextY: number, currentZoom: number) => {
    const maxOffsetX = (MAP_WIDTH * (currentZoom - 1)) / 2 + 160;
    const maxOffsetY = (MAP_HEIGHT * (currentZoom - 1)) / 2 + 160;
    return {
      x: Math.max(-maxOffsetX, Math.min(maxOffsetX, nextX)),
      y: Math.max(-maxOffsetY, Math.min(maxOffsetY, nextY)),
    };
  }, []);

  const handleZoom = (delta: number) => {
    setZoom((prev) => {
      const next = Math.max(1, Math.min(10, Number((prev + delta).toFixed(2))));
      setPan((p) => clampPan(p.x, p.y, next));
      return next;
    });
  };

  const zoomToCoords = useCallback(
    (lon: number, lat: number, targetZoom: number) => {
      const coords = projection([lon, lat]);
      if (!coords) return;
      const dx = (MAP_WIDTH / 2 - coords[0]) * targetZoom;
      const dy = (MAP_HEIGHT / 2 - coords[1]) * targetZoom;
      setZoom(targetZoom);
      setPan(clampPan(dx, dy, targetZoom));
    },
    [clampPan, projection]
  );

  const applyFocusPreset = useCallback(
    (preset: FocusPreset) => {
      if (preset.id === 'all-india' || preset.lon === undefined || preset.lat === undefined) {
        setZoom(1);
        setPan({ x: 0, y: 0 });
        if (preset.id === 'all-india') {
          setStateScope('all');
          setCgDivisionFilter('all');
          setCgDistrictFilter('all');
          setInspectedDistrictTopo(null);
        }
        return;
      }

      zoomToCoords(preset.lon, preset.lat, preset.zoom);
    },
    [zoomToCoords]
  );

  const focusPlaceOnMap = useCallback(
    (place: IndiaPlace, targetZoom = 4.6) => {
      setSelectedPlaceId(place.id);
      const z = Math.max(zoom, targetZoom);
      zoomToCoords(place.lon, place.lat, z);
    },
    [zoom, zoomToCoords]
  );

  useEffect(() => {
    if (!initialPlaceId) return;
    const target = INDIA_PLACES.find((p) => p.id === initialPlaceId);
    if (!target) return;
    setKindFilter('all');
    setStateScope('all');
    setCgDivisionFilter('all');
    setCgDistrictFilter('all');
    focusPlaceOnMap(target, target.isChhattisgarh ? 5.2 : 4.2);
  }, [focusPlaceOnMap, initialPlaceId]);

  const handleDivisionChange = (div: ChhattisgarhDivision | 'all') => {
    setCgDivisionFilter(div);
    setCgDistrictFilter('all');
    setVisibleCount(36);
    if (div !== 'all') {
      setStateScope('chhattisgarh');
      const meta = CG_DIVISIONS.find((d) => d.id === div);
      if (meta) {
        zoomToCoords(meta.lon, meta.lat, meta.zoom);
      }
    }
  };

  const handleDistrictChange = (districtName: string) => {
    setCgDistrictFilter(districtName);
    setVisibleCount(36);
    if (districtName !== 'all') {
      setStateScope('chhattisgarh');
      const match = chhattisgarhPlaces.find((p) => p.district === districtName);
      if (match) {
        setSelectedPlaceId(match.id);
        zoomToCoords(match.lon, match.lat, Math.max(zoom, 6.2));
      }
    }
  };

  const handleSelectTopoDistrict = (topoName: string) => {
    setInspectedDistrictTopo((prev) => (prev === topoName ? null : topoName));
  };

  const inspectedDistrictMeta = inspectedDistrictTopo
    ? CG_TOPO_DISTRICT_META[inspectedDistrictTopo]
    : undefined;

  const inspectedDistrictPinCount = useMemo(() => {
    if (!inspectedDistrictTopo || !inspectedDistrictMeta) return 0;
    const baseName = inspectedDistrictMeta.displayName.toLowerCase();
    return chhattisgarhPlaces.filter(
      (p) =>
        p.district.toLowerCase() === inspectedDistrictTopo.toLowerCase() ||
        baseName.includes(p.district.toLowerCase()) ||
        p.district.toLowerCase().includes(inspectedDistrictTopo.toLowerCase())
    ).length;
  }, [chhattisgarhPlaces, inspectedDistrictMeta, inspectedDistrictTopo]);

  const handleCopyPhone = (phone: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(phone).catch(() => {});
    }
    setCopiedPhone(true);
    window.setTimeout(() => setCopiedPhone(false), 1800);
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if ((e.target as HTMLElement).closest('button, [data-pin="true"]')) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDragging || !dragStartRef.current || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const scaleX = MAP_WIDTH / Math.max(rect.width, 1);
    const scaleY = MAP_HEIGHT / Math.max(rect.height, 1);
    const dx = (e.clientX - dragStartRef.current.x) * scaleX;
    const dy = (e.clientY - dragStartRef.current.y) * scaleY;
    setPan(clampPan(dragStartRef.current.panX + dx, dragStartRef.current.panY + dy, zoom));
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const selectedMeta = PLACE_KIND_META[selectedPlace.kind];
  const selectedCategory = CATEGORY_MAP[selectedPlace.categoryId];
  const selectedCategoryName = getLocalizedCategoryName(
    selectedPlace.categoryId,
    selectedCategory?.name ?? selectedPlace.categoryId,
    language
  );

  const showCgDetailsOnMap = zoom >= 2.3 || stateScope === 'chhattisgarh';

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-[#E5DFD3] dark:border-stone-800 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-blue-800 dark:text-blue-400 mb-1.5 tabular-nums">
              {language === 'hi'
                ? UI_HI.mapKicker(INDIA_PLACES.length, chhattisgarhCount)
                : `Offline India Cartography · ${INDIA_PLACES.length} Verified Places · ${chhattisgarhCount} in Chhattisgarh`}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 text-balance">
              {language === 'hi' ? UI_HI.mapTitle : 'Offline Map of India & Chhattisgarh'}
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-stone-600 dark:text-stone-400 max-w-3xl">
              {language === 'hi'
                ? UI_HI.mapSubtitle(INDIA_PLACES.length, chhattisgarhCount)
                : `Complete India state and district map populated with ${INDIA_PLACES.length} hospitals, hardware hubs, railway junctions, airports, courts, dams, reserves, and National Highways—with deep coverage across all 33 districts and 5 divisions of Chhattisgarh.`}
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EFECE5] dark:bg-stone-900 border border-[#E2DCD0] dark:border-stone-800 shrink-0 self-start">
            <button
              type="button"
              onClick={() => {
                setStateScope('all');
                setCgDivisionFilter('all');
                setCgDistrictFilter('all');
                setVisibleCount(24);
              }}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                stateScope === 'all'
                  ? 'bg-white dark:bg-[#1C1917] text-stone-950 dark:text-stone-50 shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
              }`}
            >
              {language === 'hi'
                ? UI_HI.allIndia(INDIA_PLACES.length)
                : `All India (${INDIA_PLACES.length})`}
            </button>
            <button
              type="button"
              onClick={() => {
                setStateScope('chhattisgarh');
                setVisibleCount(40);
                const cgPreset = FOCUS_PRESETS.find((p) => p.id === 'chhattisgarh');
                if (cgPreset) applyFocusPreset(cgPreset);
              }}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                stateScope === 'chhattisgarh'
                  ? 'bg-blue-800 dark:bg-blue-500 text-white dark:text-stone-950 shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
              }`}
            >
              {language === 'hi'
                ? UI_HI.cgOnly(chhattisgarhCount)
                : `Chhattisgarh Only (${chhattisgarhCount})`}
            </button>
          </div>
        </div>

        {/* Region Quick-Jump Strip */}
        <div className="flex flex-wrap items-center gap-1.5">
          {FOCUS_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyFocusPreset(preset)}
              className="min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold bg-white dark:bg-[#1C1917] border border-[#E2DCD0] dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-blue-800/50 dark:hover:border-blue-400/50 hover:text-blue-800 dark:hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              {language === 'hi' ? preset.labelHi : preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category / Place Type Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setKindFilter('all');
            setVisibleCount(24);
          }}
          className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
            kindFilter === 'all'
              ? 'bg-blue-800 dark:bg-blue-500 text-white dark:text-stone-950 border-blue-800 dark:border-blue-500'
              : 'bg-white dark:bg-[#1C1917] text-stone-700 dark:text-stone-300 border-[#E2DCD0] dark:border-stone-800 hover:border-stone-400'
          }`}
        >
          {language === 'hi'
            ? UI_HI.allCategories(stateScope === 'chhattisgarh' ? chhattisgarhCount : INDIA_PLACES.length)
            : `All Categories (${stateScope === 'chhattisgarh' ? chhattisgarhCount : INDIA_PLACES.length})`}
        </button>

        {(Object.keys(PLACE_KIND_META) as PlaceKind[]).map((kind) => {
          const meta = PLACE_KIND_META[kind];
          const count = INDIA_PLACES.filter(
            (p) =>
              p.kind === kind &&
              (stateScope === 'all' || p.isChhattisgarh) &&
              (cgDivisionFilter === 'all' || p.division === cgDivisionFilter) &&
              (cgDistrictFilter === 'all' || p.district === cgDistrictFilter)
          ).length;
          const active = kindFilter === kind;
          const kindLabel = getLocalizedPlaceKindLabel(kind, meta.label, language);
          return (
            <button
              key={kind}
              type="button"
              onClick={() => {
                setKindFilter(kind);
                setVisibleCount(24);
              }}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap ${
                active
                  ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-950 border-stone-900 dark:border-stone-100'
                  : 'bg-white dark:bg-[#1C1917] text-stone-700 dark:text-stone-300 border-[#E2DCD0] dark:border-stone-800 hover:border-stone-400'
              }`}
            >
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: meta.fillHex }}
              />
              <span>
                {kindLabel} ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Chhattisgarh Division, 33-District Filter & Cartographic Layer Toggles */}
      <div className="p-3.5 rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-stone-500 dark:text-stone-400 mr-0.5">
            {language === 'hi' ? UI_HI.cgDivisionFilterLabel : 'CG Division:'}
          </span>
          <button
            type="button"
            onClick={() => handleDivisionChange('all')}
            className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              cgDivisionFilter === 'all'
                ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-950 border-stone-900 dark:border-stone-100'
                : 'bg-[#FAF8F4] dark:bg-[#141210] text-stone-700 dark:text-stone-300 border-[#E2DCD0] dark:border-stone-800 hover:border-stone-400'
            }`}
          >
            {language === 'hi' ? UI_HI.cgAllDivisions : 'All 5 Divisions'}
          </button>
          {CG_DIVISIONS.map((div) => {
            const active = cgDivisionFilter === div.id;
            return (
              <button
                key={div.id}
                type="button"
                onClick={() => handleDivisionChange(div.id)}
                className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-blue-800 dark:bg-blue-500 text-white dark:text-stone-950 border-blue-800 dark:border-blue-500'
                    : 'bg-[#FAF8F4] dark:bg-[#141210] text-stone-700 dark:text-stone-300 border-[#E2DCD0] dark:border-stone-800 hover:border-blue-800/50'
                }`}
              >
                {language === 'hi' ? div.nameHi.replace(' संभाग', '') : div.id}
              </button>
            );
          })}

          <div className="flex items-center gap-1.5 ml-0 sm:ml-2">
            <label
              htmlFor="cg-district-select"
              className="text-xs font-semibold text-stone-500 dark:text-stone-400"
            >
              {language === 'hi' ? UI_HI.cgDistrictFilterLabel : 'District:'}
            </label>
            <select
              id="cg-district-select"
              value={cgDistrictFilter}
              onChange={(e) => handleDistrictChange(e.target.value)}
              className="min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-stone-800 dark:text-stone-200 focus:outline-none focus:border-blue-800 dark:focus:border-blue-400 cursor-pointer"
            >
              <option value="all">
                {language === 'hi' ? UI_HI.cgAllDistricts : 'All 33 CG Districts'}
              </option>
              {availableCgDistricts.map((dist) => (
                <option key={dist.name} value={dist.name}>
                  {dist.name} ({districtCounts[dist.name] || 0})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Map Vector Layer Toggles */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 lg:pt-0 border-t lg:border-t-0 border-[#EFECE5] dark:border-stone-800">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-500 dark:text-stone-400 mr-1">
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          <button
            type="button"
            onClick={() => setShowHighways((v) => !v)}
            className={`min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
              showHighways
                ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 border-amber-300 dark:border-amber-700'
                : 'bg-[#FAF8F4] dark:bg-[#141210] text-stone-500 border-[#E2DCD0] dark:border-stone-800'
            }`}
          >
            <span className="w-2.5 h-0.5 bg-amber-600 dark:bg-amber-400 rounded-full" />
            <span>{language === 'hi' ? UI_HI.cgLayerHighways : 'Highways (NH)'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowRivers((v) => !v)}
            className={`min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
              showRivers
                ? 'bg-sky-50 dark:bg-sky-950/40 text-sky-900 dark:text-sky-300 border-sky-300 dark:border-sky-700'
                : 'bg-[#FAF8F4] dark:bg-[#141210] text-stone-500 border-[#E2DCD0] dark:border-stone-800'
            }`}
          >
            <span className="w-2.5 h-0.5 bg-sky-600 dark:bg-sky-400 rounded-full" />
            <span>{language === 'hi' ? UI_HI.cgLayerRivers : 'Rivers'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowLabels((v) => !v)}
            className={`min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              showLabels
                ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-300 border-blue-300 dark:border-blue-700'
                : 'bg-[#FAF8F4] dark:bg-[#141210] text-stone-500 border-[#E2DCD0] dark:border-stone-800'
            }`}
          >
            {language === 'hi' ? UI_HI.cgLayerLabels : 'District & Place Labels'}
          </button>
        </div>
      </div>

      {/* Main India Map Canvas + Selected Inspector Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-8 relative rounded-2xl overflow-hidden border border-[#DFD8C8] dark:border-stone-800 bg-[#EBF1F6] dark:bg-[#10161F] flex flex-col justify-between">
          {/* Interactive Chhattisgarh District Info Overlay */}
          {inspectedDistrictMeta && (
            <div className="absolute top-3 left-3 z-10 max-w-xs sm:max-w-sm rounded-xl bg-white/95 dark:bg-stone-900/95 backdrop-blur-sm border border-[#E2DCD0] dark:border-stone-700 p-3 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-blue-800 dark:text-blue-400">
                    {language === 'hi' ? UI_HI.cgDistrictInfoLabel : 'Chhattisgarh District'} ·{' '}
                    {inspectedDistrictMeta.division}{' '}
                    {language === 'hi' ? UI_HI.cgDivisionSuffix : 'Division'}
                  </p>
                  <p className="text-sm font-bold text-stone-950 dark:text-stone-50 truncate">
                    {language === 'hi'
                      ? inspectedDistrictMeta.nameHi
                      : inspectedDistrictMeta.displayName}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectedDistrictTopo(null)}
                  aria-label="Close district card"
                  className="p-1 rounded-md text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="mt-1 text-xs text-stone-600 dark:text-stone-300 leading-snug">
                {language === 'hi' ? inspectedDistrictMeta.noteHi : inspectedDistrictMeta.note}
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-stone-500 dark:text-stone-400 tabular-nums">
                  HQ: {inspectedDistrictMeta.hq} ·{' '}
                  {language === 'hi'
                    ? UI_HI.cgPinsInDistrict(inspectedDistrictPinCount)
                    : `${inspectedDistrictPinCount} pins`}
                </span>
                {CG_ALL_33_DISTRICTS.some(
                  (d) =>
                    d.name.toLowerCase() === inspectedDistrictMeta.topoName.toLowerCase() ||
                    inspectedDistrictMeta.displayName
                      .toLowerCase()
                      .startsWith(d.name.toLowerCase())
                ) && (
                  <button
                    type="button"
                    onClick={() => {
                      const matchedDist = CG_ALL_33_DISTRICTS.find(
                        (d) =>
                          d.name.toLowerCase() ===
                            inspectedDistrictMeta.topoName.toLowerCase() ||
                          inspectedDistrictMeta.displayName
                            .toLowerCase()
                            .startsWith(d.name.toLowerCase())
                      );
                      if (matchedDist) {
                        handleDistrictChange(
                          cgDistrictFilter === matchedDist.name ? 'all' : matchedDist.name
                        );
                      }
                    }}
                    className="text-[11px] font-semibold text-blue-800 dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    {cgDistrictFilter !== 'all'
                      ? language === 'hi'
                        ? UI_HI.cgClearDistrictFilter
                        : 'Clear Filter'
                      : language === 'hi'
                        ? UI_HI.cgFilterThisDistrict
                        : 'Filter District Pins'}
                  </button>
                )}
              </div>
            </div>
          )}

          <svg
            ref={svgRef}
            viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onDoubleClick={() => handleZoom(1.4)}
            className={`w-full h-auto block select-none touch-none ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            role="img"
            aria-label={
              language === 'hi'
                ? '36 राज्यों, छत्तीसगढ़ के सभी 33 ज़िलों, राष्ट्रीय राजमार्गों और नदियों वाला ऑफ़लाइन भारत मानचित्र'
                : 'Interactive offline map of India with 36 states, all Chhattisgarh districts, National Highways, rivers, and verified places'
            }
          >
            <g
              transform={`translate(${MAP_WIDTH / 2 + pan.x}, ${MAP_HEIGHT / 2 + pan.y}) scale(${zoom}) translate(${-MAP_WIDTH / 2}, ${-MAP_HEIGHT / 2})`}
            >
              {/* All 36 Indian States & UTs */}
              <g>
                {statePaths.map((state) => (
                  <path
                    key={state.id}
                    d={state.d}
                    className={
                      state.isChhattisgarh
                        ? 'fill-[#F3E9D2] dark:fill-[#2D261B] stroke-blue-800 dark:stroke-blue-400'
                        : 'fill-[#FBF9F4] dark:fill-[#24211D] stroke-[#B9B09E] dark:stroke-[#44403C]'
                    }
                    strokeWidth={(state.isChhattisgarh ? 1.55 : 0.75) / Math.sqrt(zoom)}
                  />
                ))}
              </g>

              {/* Rest of India District Lines (visible when zoomed in) */}
              {zoom >= 2.1 && (
                <g opacity={0.4}>
                  {otherDistrictPaths.map((dist) => (
                    <path
                      key={dist.id}
                      d={dist.d}
                      fill="none"
                      className="stroke-[#C6BEB0] dark:stroke-[#57534E]"
                      strokeWidth={0.45 / Math.sqrt(zoom)}
                    />
                  ))}
                </g>
              )}

              {/* Chhattisgarh Interactive Internal District Polygons */}
              <g>
                {cgDistrictPaths.map((dist) => {
                  const isInspected = inspectedDistrictTopo === dist.name;
                  return (
                    <path
                      key={dist.id}
                      d={dist.d}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectTopoDistrict(dist.name);
                      }}
                      className={
                        isInspected
                          ? 'fill-blue-800/15 dark:fill-blue-400/20 stroke-blue-900 dark:stroke-blue-300 cursor-pointer transition-colors'
                          : 'fill-transparent hover:fill-blue-800/8 dark:hover:fill-blue-400/10 stroke-blue-800/45 dark:stroke-blue-300/45 cursor-pointer transition-colors'
                      }
                      strokeWidth={(isInspected ? 1.3 : 0.75) / Math.sqrt(zoom)}
                    >
                      <title>{dist.name}, Chhattisgarh</title>
                    </path>
                  );
                })}
              </g>

              {/* Chhattisgarh Major Rivers Overlay */}
              {showRivers && (
                <g pointerEvents="none">
                  {cgRiverLines.map((river) => (
                    <g key={river.id}>
                      <polyline
                        points={river.pointsAttr}
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="stroke-sky-600/65 dark:stroke-sky-400/55"
                        strokeWidth={(showCgDetailsOnMap ? 1.8 : 1.1) / Math.pow(zoom, 0.65)}
                      />
                      {showLabels && zoom >= 2.6 && (
                        <text
                          x={river.lx}
                          y={river.ly}
                          textAnchor="middle"
                          fontSize={8.5 / Math.pow(zoom, 0.72)}
                          fontStyle="italic"
                          className="fill-sky-800/85 dark:fill-sky-300/85 font-medium"
                        >
                          {language === 'hi' ? river.nameHi : river.name}
                        </text>
                      )}
                    </g>
                  ))}
                </g>
              )}

              {/* Chhattisgarh Major National Highways Overlay */}
              {showHighways && (
                <g pointerEvents="none">
                  {cgHighwayLines.map((hw) => (
                    <g key={hw.id}>
                      <polyline
                        points={hw.pointsAttr}
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeDasharray={
                          zoom >= 2.5
                            ? `${4 / Math.pow(zoom, 0.6)} ${2.5 / Math.pow(zoom, 0.6)}`
                            : undefined
                        }
                        className="stroke-amber-700/70 dark:stroke-amber-400/65"
                        strokeWidth={(showCgDetailsOnMap ? 1.6 : 1.0) / Math.pow(zoom, 0.65)}
                      />
                      {showLabels && zoom >= 2.5 && (
                        <g transform={`translate(${hw.lx}, ${hw.ly})`}>
                          <rect
                            x={-16 / Math.pow(zoom, 0.7)}
                            y={-6 / Math.pow(zoom, 0.7)}
                            width={32 / Math.pow(zoom, 0.7)}
                            height={11 / Math.pow(zoom, 0.7)}
                            rx={2.5 / Math.pow(zoom, 0.7)}
                            className="fill-amber-100/95 dark:fill-amber-950/90 stroke-amber-700/60 dark:stroke-amber-500/60"
                            strokeWidth={0.6 / Math.pow(zoom, 0.7)}
                          />
                          <text
                            textAnchor="middle"
                            dominantBaseline="central"
                            fontSize={6.8 / Math.pow(zoom, 0.7)}
                            className="fill-amber-950 dark:fill-amber-200 font-bold"
                          >
                            {hw.code.split(' ')[0]}
                          </text>
                        </g>
                      )}
                    </g>
                  ))}
                </g>
              )}

              {/* Neighboring States Context Labels when zoomed into Chhattisgarh */}
              {showLabels && zoom >= 2.3 && (
                <g pointerEvents="none">
                  {cgNeighborLabels.map((st) => (
                    <text
                      key={st.id}
                      x={st.x}
                      y={st.y}
                      textAnchor="middle"
                      fontSize={9.5 / Math.pow(zoom, 0.68)}
                      className="fill-stone-400/90 dark:fill-stone-500/85 font-semibold tracking-wider uppercase"
                    >
                      {language === 'hi' ? st.nameHi : st.name}
                    </text>
                  ))}
                </g>
              )}

              {/* Chhattisgarh District Name Labels */}
              {showLabels && zoom >= 2.7 && (
                <g pointerEvents="none">
                  {cgDistrictPaths.map((dist) => {
                    const meta = CG_TOPO_DISTRICT_META[dist.name];
                    const shortLabel = meta
                      ? language === 'hi'
                        ? meta.nameHi.split(' (')[0]
                        : meta.displayName.split(' (')[0]
                      : dist.name;
                    return (
                      <text
                        key={`lbl-${dist.id}`}
                        x={dist.cx}
                        y={dist.cy}
                        textAnchor="middle"
                        fontSize={7.8 / Math.pow(zoom, 0.68)}
                        className="fill-stone-700/80 dark:fill-stone-200/80 stroke-[#F3E9D2]/85 dark:stroke-[#1C1917]/90 font-semibold"
                        strokeWidth={1.4 / Math.pow(zoom, 0.68)}
                        style={{ paintOrder: 'stroke' }}
                      >
                        {shortLabel}
                      </text>
                    );
                  })}
                </g>
              )}

              {/* All Place Pins Across India & Chhattisgarh */}
              {projectedPlaces.map(({ place, x, y }) => {
                const isSelected = selectedPlace.id === place.id;
                const meta = PLACE_KIND_META[place.kind];
                const baseR = place.isFeatured
                  ? 5.2
                  : place.isChhattisgarh
                    ? 3.7
                    : 2.9;
                const radius = (isSelected ? 7.2 : baseR) / Math.pow(zoom, 0.58);
                const shouldShowPinLabel =
                  showLabels &&
                  (isSelected ||
                    (place.isChhattisgarh &&
                      ((place.isFeatured && zoom >= 3.4) || zoom >= 5.2)));

                return (
                  <g
                    key={place.id}
                    data-pin="true"
                    transform={`translate(${x}, ${y})`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPlaceId(place.id);
                    }}
                    className="cursor-pointer"
                  >
                    {isSelected && (
                      <circle
                        r={radius * 2.3}
                        fill={meta.fillHex}
                        fillOpacity={0.25}
                      />
                    )}
                    <circle
                      r={radius}
                      fill={meta.fillHex}
                      stroke="#FFFFFF"
                      strokeWidth={(isSelected ? 1.6 : 0.85) / Math.pow(zoom, 0.58)}
                    />
                    {shouldShowPinLabel && (
                      <text
                        x={radius + 2.5 / Math.pow(zoom, 0.58)}
                        y={0}
                        dominantBaseline="central"
                        fontSize={7.5 / Math.pow(zoom, 0.65)}
                        className="fill-stone-900 dark:fill-stone-100 stroke-[#FAF8F4]/90 dark:stroke-[#141210]/90 font-semibold pointer-events-none"
                        strokeWidth={1.8 / Math.pow(zoom, 0.65)}
                        style={{ paintOrder: 'stroke' }}
                      >
                        {place.name.split(',')[0].slice(0, 26)}
                      </text>
                    )}
                    <title>
                      {place.name} ({place.city}, {place.state})
                    </title>
                  </g>
                );
              })}
            </g>
          </svg>

          {/* Zoom Controls */}
          <div className="absolute top-3 right-3 flex flex-col gap-1 bg-white/95 dark:bg-stone-900/95 backdrop-blur-sm border border-[#E2DCD0] dark:border-stone-700 rounded-xl p-1 shadow-sm">
            <button
              type="button"
              onClick={() => handleZoom(1.0)}
              aria-label={language === 'hi' ? 'मानचित्र ज़ूम इन करें' : 'Zoom in India map'}
              title={language === 'hi' ? 'ज़ूम इन' : 'Zoom in'}
              className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-stone-700 dark:text-stone-200 hover:bg-[#EFECE5] dark:hover:bg-stone-800 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleZoom(-1.0)}
              aria-label={language === 'hi' ? 'मानचित्र ज़ूम आउट करें' : 'Zoom out India map'}
              title={language === 'hi' ? 'ज़ूम आउट' : 'Zoom out'}
              className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-stone-700 dark:text-stone-200 hover:bg-[#EFECE5] dark:hover:bg-stone-800 transition-colors cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setZoom(1);
                setPan({ x: 0, y: 0 });
                setInspectedDistrictTopo(null);
              }}
              aria-label={language === 'hi' ? 'मानचित्र रीसेट करें' : 'Reset India map view'}
              title={language === 'hi' ? 'रीसेट' : 'Reset view'}
              className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-stone-700 dark:text-stone-200 hover:bg-[#EFECE5] dark:hover:bg-stone-800 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="px-4 py-2.5 bg-white/90 dark:bg-[#1C1917]/95 border-t border-[#E2DCD0] dark:border-stone-800 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 dark:text-stone-400">
            <span>
              {language === 'hi'
                ? UI_HI.mapHint
                : 'Chhattisgarh highlighted with districts, NH highways & rivers · Click a district or pin, drag to pan, double-click to zoom'}
            </span>
            <span className="tabular-nums font-medium">
              {projectedPlaces.length} {language === 'hi' ? UI_HI.pinsLabel : 'Pins'} · {zoom.toFixed(1)}×
            </span>
          </div>
        </div>

        {/* Selected Location Inspector Panel */}
        <aside className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-5 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className={`text-xs font-semibold ${selectedMeta.colorClass} truncate`}>
                {getLocalizedPlaceKindLabel(selectedPlace.kind, selectedPlace.kindLabel, language)}
              </span>
              <span className="text-xs font-medium text-stone-500 dark:text-stone-400 tabular-nums shrink-0">
                {selectedPlace.lat.toFixed(4)}°N, {selectedPlace.lon.toFixed(4)}°E
              </span>
            </div>

            <h2 className="text-xl font-bold tracking-tight text-stone-950 dark:text-stone-50 text-balance">
              {selectedPlace.name}
            </h2>

            {selectedPlace.division && (
              <p className="mt-1 text-xs font-semibold text-blue-800 dark:text-blue-400">
                {selectedPlace.division}{' '}
                {language === 'hi' ? UI_HI.cgDivisionSuffix : 'Division'} · {selectedPlace.district}
              </p>
            )}

            <p className="mt-1.5 text-xs sm:text-sm font-medium text-stone-500 dark:text-stone-400 flex items-start gap-1.5">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-stone-400" aria-hidden="true" />
              <span>
                {selectedPlace.address} · {selectedPlace.district}, {selectedPlace.state}
              </span>
            </p>

            <p className="mt-3 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
              {selectedPlace.summary}
            </p>

            {/* Rich Place Logistics & Field Details */}
            {(selectedPlace.nearestLandmark ||
              selectedPlace.highway ||
              selectedPlace.hours ||
              selectedPlace.phone ||
              (selectedPlace.services && selectedPlace.services.length > 0) ||
              selectedPlace.fieldTip) && (
              <div className="mt-4 p-3.5 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E5DFD3] dark:border-stone-800 space-y-2.5 text-xs">
                {selectedPlace.nearestLandmark && (
                  <div className="flex items-start gap-2">
                    <Navigation
                      className="w-3.5 h-3.5 text-stone-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-semibold text-stone-500 dark:text-stone-400">
                        {language === 'hi' ? UI_HI.cgInspectorLandmark : 'Landmark'}:{' '}
                      </span>
                      <span className="text-stone-800 dark:text-stone-200">
                        {selectedPlace.nearestLandmark}
                      </span>
                    </div>
                  </div>
                )}

                {selectedPlace.highway && (
                  <div className="flex items-start gap-2">
                    <Route
                      className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-semibold text-stone-500 dark:text-stone-400">
                        {language === 'hi' ? UI_HI.cgInspectorHighway : 'Corridor'}:{' '}
                      </span>
                      <span className="text-stone-800 dark:text-stone-200">
                        {selectedPlace.highway}
                      </span>
                    </div>
                  </div>
                )}

                {selectedPlace.hours && (
                  <div className="flex items-start gap-2">
                    <Clock
                      className="w-3.5 h-3.5 text-stone-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-semibold text-stone-500 dark:text-stone-400">
                        {language === 'hi' ? UI_HI.cgInspectorHours : 'Hours'}:{' '}
                      </span>
                      <span className="text-stone-800 dark:text-stone-200">
                        {selectedPlace.hours}
                      </span>
                    </div>
                  </div>
                )}

                {selectedPlace.phone && (
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <Phone
                        className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-semibold text-stone-500 dark:text-stone-400">
                        {language === 'hi' ? UI_HI.cgInspectorPhone : 'Phone'}:{' '}
                      </span>
                      <a
                        href={`tel:${selectedPlace.phone.replace(/[^+\d]/g, '')}`}
                        className="font-bold text-blue-800 dark:text-blue-400 hover:underline tabular-nums"
                      >
                        {selectedPlace.phone}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyPhone(selectedPlace.phone!)}
                      className="px-2 py-1 rounded-md bg-white dark:bg-stone-800 border border-[#E2DCD0] dark:border-stone-700 text-[11px] font-semibold text-stone-700 dark:text-stone-200 inline-flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      {copiedPhone ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span>{language === 'hi' ? UI_HI.helplinesCopied : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>{language === 'hi' ? UI_HI.helplinesCopy : 'Copy'}</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                {selectedPlace.services && selectedPlace.services.length > 0 && (
                  <div className="pt-1 border-t border-[#EAE4D7] dark:border-stone-800">
                    <p className="font-semibold text-stone-500 dark:text-stone-400 mb-1.5">
                      {language === 'hi' ? UI_HI.cgInspectorServices : 'On-Site Facilities'}:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedPlace.services.map((svc) => (
                        <span
                          key={svc}
                          className="px-2 py-0.5 rounded-md bg-white dark:bg-stone-900 border border-[#E2DCD0] dark:border-stone-700 text-[11px] font-medium text-stone-700 dark:text-stone-300"
                        >
                          {svc}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedPlace.fieldTip && (
                  <div className="pt-1.5 border-t border-[#EAE4D7] dark:border-stone-800 flex items-start gap-2 text-amber-900 dark:text-amber-300">
                    <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="leading-snug">
                      <span className="font-semibold">
                        {language === 'hi' ? UI_HI.cgInspectorFieldTip : 'Field Tip'}:{' '}
                      </span>
                      {selectedPlace.fieldTip}
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="mt-5 pt-4 border-t border-[#EFECE5] dark:border-stone-800">
              <p className="text-xs font-semibold text-stone-500 dark:text-stone-400 mb-2.5">
                {language === 'hi'
                  ? UI_HI.associatedGuides(selectedCategoryName)
                  : `Associated ${selectedCategoryName} Guides`}
              </p>

              <div className="space-y-2">
                {linkedArticles.map((art) => {
                  const localizedArt = getLocalizedArticle(art, language);
                  return (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => onSelectArticle(art)}
                      className="group w-full text-left px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E5DFD3] dark:border-stone-800 hover:border-blue-800/50 dark:hover:border-blue-400/50 transition-colors flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm font-semibold text-stone-800 dark:text-stone-200 group-hover:text-blue-800 dark:group-hover:text-blue-400 line-clamp-2">
                        {localizedArt.title}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="w-4 h-4 shrink-0 text-stone-400 group-hover:text-blue-800 dark:group-hover:text-blue-400"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => focusPlaceOnMap(selectedPlace, selectedPlace.isChhattisgarh ? 6.0 : 4.5)}
            className="w-full min-h-[42px] px-4 py-2 rounded-xl bg-[#EFECE5] hover:bg-[#E5DFD3] dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-900 dark:text-stone-100 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>{language === 'hi' ? UI_HI.centerZoomPin : 'Center & Zoom Pin'}</span>
          </button>
        </aside>
      </div>

      {/* Searchable Offline India & Chhattisgarh Directory */}
      <div className="pt-2 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-stone-950 dark:text-stone-50">
              {language === 'hi' ? UI_HI.directoryTitle : 'Verified Locations Directory'}
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 tabular-nums">
              {language === 'hi'
                ? UI_HI.directorySummary(
                    Math.min(visibleCount, directoryMatches.length),
                    directoryMatches.length
                  )
                : `Showing ${Math.min(visibleCount, directoryMatches.length)} of ${directoryMatches.length} matching places (Chhattisgarh prioritized first)`}
            </p>
          </div>

          <div className="relative w-full sm:w-80">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="search"
              value={directoryQuery}
              onChange={(e) => {
                setDirectoryQuery(e.target.value);
                setVisibleCount(24);
              }}
              placeholder={
                language === 'hi'
                  ? UI_HI.directorySearchPlaceholder
                  : 'Search city, district, NH highway, service...'
              }
              aria-label={language === 'hi' ? 'मानचित्र स्थान खोजें' : 'Filter India map locations'}
              className="w-full min-h-[40px] pl-10 pr-9 py-2 rounded-xl bg-white dark:bg-[#1C1917] border border-[#E2DCD0] dark:border-stone-800 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-blue-800 dark:focus:border-blue-400"
            />
            {directoryQuery && (
              <button
                type="button"
                onClick={() => setDirectoryQuery('')}
                aria-label={language === 'hi' ? 'फ़िल्टर साफ़ करें' : 'Clear location filter'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {directoryMatches.slice(0, visibleCount).map((place) => {
            const meta = PLACE_KIND_META[place.kind];
            const isSelected = selectedPlace.id === place.id;
            return (
              <button
                key={place.id}
                type="button"
                onClick={() => focusPlaceOnMap(place, place.isChhattisgarh ? 5.6 : 4.2)}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-white dark:bg-[#1C1917] border-blue-800 dark:border-blue-400 ring-1 ring-blue-800/20 dark:ring-blue-400/20'
                    : 'bg-white dark:bg-[#1C1917] border-[#E5DFD3] dark:border-stone-800 hover:border-stone-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className={`text-xs font-semibold truncate ${meta.colorClass}`}>
                    {place.city}, {place.district !== place.city ? `${place.district}, ` : ''}
                    {place.state}
                  </span>
                  <span className="text-[11px] text-stone-400 tabular-nums shrink-0">
                    {place.lat.toFixed(2)}°N, {place.lon.toFixed(2)}°E
                  </span>
                </div>
                <p className="text-sm font-semibold text-stone-900 dark:text-stone-100 leading-snug">
                  {place.name}
                </p>
                <p className="mt-1 text-xs text-stone-500 dark:text-stone-400 truncate">
                  {getLocalizedPlaceKindLabel(place.kind, place.kindLabel, language)}
                  {place.highway ? ` · ${place.highway.split('(')[0].trim()}` : ''}
                </p>
              </button>
            );
          })}
        </div>

        {visibleCount < directoryMatches.length && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 36)}
              className="min-h-[42px] px-5 py-2 rounded-xl bg-white dark:bg-[#1C1917] border border-[#E2DCD0] dark:border-stone-800 hover:border-blue-800/50 dark:hover:border-blue-400/50 text-xs sm:text-sm font-semibold text-stone-800 dark:text-stone-200 transition-colors cursor-pointer"
            >
              {language === 'hi'
                ? UI_HI.showMoreLocations(directoryMatches.length - visibleCount)
                : `Show More Locations (${directoryMatches.length - visibleCount} remaining)`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
