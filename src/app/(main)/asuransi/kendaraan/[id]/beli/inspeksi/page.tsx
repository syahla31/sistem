'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  Video,
  Camera,
  Play,
  Pause,
  Square,
  Info,
  X,
  Check,
  Bookmark,
} from 'lucide-react';
import { VEHICLE_PRODUCTS } from '@/lib/mockVehicleProducts';

interface InspectionArea {
  id: string;
  stepNumber: number;
  title: string;
  summaryTitle: string;
  description: string;
  guideText: string;
  question: string;
  yesLabel: string;
  noLabel: string;
}

const INSPECTION_AREAS: InspectionArea[] = [
  {
    id: 'depan',
    stepNumber: 1,
    title: 'Tampak Depan',
    summaryTitle: 'Tampak Depan',
    description: 'kap mesin, gril, bumper depan, lampu depan, sepatbor',
    guideText:
      'Arahkan kamera ke bagian kap mesin, gril, bumper depan, lampu depan, sepatbor',
    question: 'Apakah ada kerusakan dibagian depan kendaraan?',
    yesLabel: 'Ya, ada',
    noLabel: 'Tidak ada',
  },
  {
    id: 'kanan',
    stepNumber: 2,
    title: 'Sisi Kanan',
    summaryTitle: 'Sisi Kanan',
    description: 'kaca spion, pintu mobil, jendela, fender roda, pilar bodi.',
    guideText:
      'Arahkan kamera ke bagian kaca spion, pintu mobil, jendela, fender roda, pilar bodi',
    question: 'Apakah terdapat kerusakan pada bagian ini?',
    yesLabel: 'Ada kerusakan',
    noLabel: 'Tidak ada kerusakan',
  },
  {
    id: 'belakang',
    stepNumber: 3,
    title: 'Tampak Belakang',
    summaryTitle: 'Tampak belakang',
    description:
      'pintu bagasi, lampu rem, lampu mundur, bumper belakang, kaca belakang',
    guideText:
      'Arahkan kamera ke bagian pintu bagasi, lampu rem, lampu mundur, bumper belakang, kaca belakang',
    question: 'Apakah terdapat kerusakan pada bagian ini?',
    yesLabel: 'Ada kerusakan',
    noLabel: 'Tidak ada kerusakan',
  },
  {
    id: 'kiri',
    stepNumber: 4,
    title: 'Sisi Kiri',
    summaryTitle: 'Sisi Kiri',
    description: 'kaca spion, pintu mobil, jendela, fender roda, pilar bodi.',
    guideText:
      'Arahkan kamera ke bagian kaca spion, pintu mobil, jendela, fender roda, pilar bodi',
    question: 'Apakah terdapat kerusakan pada bagian ini?',
    yesLabel: 'Ada kerusakan',
    noLabel: 'Tidak ada kerusakan',
  },
  {
    id: 'interior',
    stepNumber: 5,
    title: 'Interior',
    summaryTitle: 'Interior',
    description: 'dashboard, jok, setir, sabuk pengaman, panel pintu',
    guideText:
      'Arahkan kamera ke bagian dashboard, jok, setir, sabuk pengaman, panel pintu',
    question: 'Apakah terdapat kerusakan pada bagian ini?',
    yesLabel: 'Ada kerusakan',
    noLabel: 'Tidak ada kerusakan',
  },
];

interface DamagePanelItem {
  name: string;
  damageType: string;
  videoRecorded: boolean;
  photoCaptured: boolean;
}

interface AreaInspectionResult {
  completed: boolean;
  durationSec: number;
  hasDamage: 'yes' | 'no' | null;
  panelCount: string;
  panels: DamagePanelItem[];
}

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function InspeksiKendaraanContent() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const isClaimMode = searchParams.get('mode') === 'klaim';

  const product =
    VEHICLE_PRODUCTS.find((p) => p.id === params.id) || VEHICLE_PRODUCTS[0];

  const [view, setView] = useState<'list' | 'camera' | 'review' | 'summary'>(
    'list'
  );
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const [results, setResults] = useState<Record<string, AreaInspectionResult>>(
    {}
  );

  const [cameraMode, setCameraMode] = useState<
    | { type: 'area' }
    | { type: 'damage_video'; panelIdx: number }
    | { type: 'damage_photo'; panelIdx: number }
  >({ type: 'area' });

  const [recordState, setRecordState] = useState<
    'idle' | 'recording' | 'paused' | 'preview'
  >('idle');
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [claimSubmitModal, setClaimSubmitModal] = useState<
    'none' | 'confirm' | 'success'
  >('none');

  useEffect(() => {
    if (view !== 'camera' || recordState !== 'recording') return;
    const timer = setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [view, recordState]);

  const currentArea = INSPECTION_AREAS[activeIndex];
  const currentResult: AreaInspectionResult = results[currentArea.id] || {
    completed: false,
    durationSec: 12,
    hasDamage: null,
    panelCount: '',
    panels: [],
  };

  const updateCurrentResult = (patch: Partial<AreaInspectionResult>) => {
    setResults((prev) => ({
      ...prev,
      [currentArea.id]: {
        ...currentResult,
        ...patch,
      },
    }));
  };

  const openAreaCamera = (index: number) => {
    setActiveIndex(index);
    setCameraMode({ type: 'area' });
    setRecordState('idle');
    setElapsedSec(0);
    setView('camera');
  };

  const openAreaReview = (index: number) => {
    setActiveIndex(index);
    setView('review');
  };

  const handleSaveCamera = () => {
    if (cameraMode.type === 'area') {
      updateCurrentResult({
        durationSec: elapsedSec > 0 ? elapsedSec : 12,
      });
      setView('review');
    } else if (cameraMode.type === 'damage_video') {
      const nextPanels = [...currentResult.panels];
      if (nextPanels[cameraMode.panelIdx]) {
        nextPanels[cameraMode.panelIdx] = {
          ...nextPanels[cameraMode.panelIdx],
          videoRecorded: true,
        };
      }
      updateCurrentResult({ panels: nextPanels });
      setView('review');
    } else if (cameraMode.type === 'damage_photo') {
      const nextPanels = [...currentResult.panels];
      if (nextPanels[cameraMode.panelIdx]) {
        nextPanels[cameraMode.panelIdx] = {
          ...nextPanels[cameraMode.panelIdx],
          photoCaptured: true,
        };
      }
      updateCurrentResult({ panels: nextPanels });
      setView('review');
    }
  };

  const handlePanelCountChange = (rawVal: string) => {
    const clean = rawVal.replace(/\D/g, '');
    const count = Math.min(Number(clean || 0), 10);
    const nextPanels: DamagePanelItem[] = Array.from(
      { length: count },
      (_, idx) =>
        currentResult.panels[idx] || {
          name: '',
          damageType: '',
          videoRecorded: false,
          photoCaptured: false,
        }
    );
    updateCurrentResult({
      panelCount: clean,
      panels: nextPanels,
    });
  };

  const updatePanelField = (
    idx: number,
    patch: Partial<DamagePanelItem>
  ) => {
    const nextPanels = [...currentResult.panels];
    nextPanels[idx] = { ...nextPanels[idx], ...patch };
    updateCurrentResult({ panels: nextPanels });
  };

  /* ==========================================================================
   * LAYAR 2: KAMERA VIDEO KONDISI KENDARAAN / REKAM BAGIAN KERUSAKAN
   * ======================================================================== */
  if (view === 'camera') {
    const isDamageCamera = cameraMode.type !== 'area';
    const isPhotoOnly = cameraMode.type === 'damage_photo';

    return (
      <div className="fixed inset-0 bg-[#1A1A1A] z-50 flex flex-col justify-between text-white">
        <div>
          <div className="bg-[#0D0D0D] px-4 h-14 flex items-center">
            <button
              type="button"
              onClick={() =>
                isDamageCamera ? setView('review') : setView('list')
              }
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft size={18} />
            </button>
          </div>

          <div className="bg-[#242424] px-4 py-3 flex items-center justify-between text-[13px]">
            {isDamageCamera ? (
              <span className="font-medium text-white">
                {isPhotoOnly
                  ? 'Foto Bagian Kerusakan'
                  : 'Rekam Bagian Kerusakan'}
              </span>
            ) : (
              <>
                <span className="font-bold text-[#F5A623] tracking-wide">
                  LANGKAH {currentArea.stepNumber} DARI {INSPECTION_AREAS.length}
                </span>
                <span className="font-medium text-white">
                  {currentArea.title}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex-1 relative overflow-hidden bg-gray-800 flex items-center justify-center">
          <img
            src="/images/kendaraan.png"
            alt="Preview Kendaraan"
            className="w-full h-full object-cover opacity-85"
          />

          <div
            className="bg-black/65 backdrop-blur-xs rounded-xl px-3.5 py-2.5 flex items-start gap-2.5"
            style={{
              position: 'absolute',
              bottom: '16px',
              left: '16px',
              right: '16px',
            }}
          >
            <Info size={16} className="text-[#F5A623] shrink-0 mt-0.5" />
            <p className="text-[11.5px] text-white/95 leading-relaxed">
              {isDamageCamera
                ? 'Arahkan kamera ke bagian yang rusak'
                : currentArea.guideText}
            </p>
          </div>
        </div>

        <div className="bg-[#0D0D0D] px-6 pt-5 pb-8">
          {!isPhotoOnly && (
            <div className="flex items-center justify-center gap-2 mb-5">
              <span
                className={`w-2.5 h-2.5 rounded-full bg-[#E53935] ${
                  recordState === 'recording' ? 'animate-pulse' : ''
                }`}
              />
              <span className="text-[15px] font-bold tracking-wider tabular-nums">
                {formatTimer(elapsedSec)}
              </span>
            </div>
          )}

          {isPhotoOnly ? (
            recordState === 'preview' ? (
              <div className="max-w-md mx-auto flex items-center justify-between px-4">
                <button
                  type="button"
                  onClick={() => setRecordState('idle')}
                  className="text-[15px] font-medium text-white hover:opacity-80 cursor-pointer"
                >
                  Ambil Ulang
                </button>
                <button
                  type="button"
                  onClick={handleSaveCamera}
                  className="text-[15px] font-semibold text-white hover:opacity-80 cursor-pointer"
                >
                  Simpan
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => setRecordState('preview')}
                  className="w-16 h-16 rounded-full border-2 border-white p-1 flex items-center justify-center cursor-pointer"
                >
                  <span className="w-full h-full rounded-full bg-white block" />
                </button>
              </div>
            )
          ) : recordState === 'idle' ? (
            <div className="flex flex-col items-center">
              <button
                type="button"
                onClick={() => setRecordState('recording')}
                aria-label="Mulai Rekam"
                className="w-16 h-16 rounded-full border-2 border-white/80 p-1.5 flex items-center justify-center hover:scale-105 transition cursor-pointer"
              >
                <span className="w-full h-full rounded-full bg-[#E53935] block" />
              </button>
              <p className="text-[12px] text-white/85 mt-4">
                Rekam minimal 30 detik secara perlahan
              </p>
            </div>
          ) : recordState === 'recording' || recordState === 'paused' ? (
            <div className="flex flex-col items-center">
              <div className="bg-[#242424] rounded-full px-6 py-3 flex items-center gap-7">
                <button
                  type="button"
                  onClick={() =>
                    setRecordState(
                      recordState === 'recording' ? 'paused' : 'recording'
                    )
                  }
                  aria-label="Jeda"
                  className="text-white hover:opacity-80 cursor-pointer"
                >
                  {recordState === 'recording' ? (
                    <Pause size={20} fill="white" />
                  ) : (
                    <Play size={20} fill="white" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setRecordState('preview')}
                  aria-label="Stop"
                  className="text-white hover:opacity-80 cursor-pointer"
                >
                  <Square size={18} fill="white" />
                </button>
              </div>
              <p className="text-[12px] text-white/85 mt-4">
                Rekam minimal 30 detik secara perlahan
              </p>
            </div>
          ) : (
            <div className="max-w-md mx-auto flex items-center justify-between px-4 pt-2 pb-1">
              <button
                type="button"
                onClick={() => {
                  setElapsedSec(0);
                  setRecordState('idle');
                }}
                className="text-[15px] font-medium text-white hover:opacity-80 cursor-pointer"
              >
                Rekam Ulang
              </button>
              <button
                type="button"
                onClick={handleSaveCamera}
                className="text-[15px] font-semibold text-white hover:opacity-80 cursor-pointer"
              >
                Simpan
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* ==========================================================================
   * LAYAR 3: REVIEW VIDEO & FORM KERUSAKAN PANEL
   * ======================================================================== */
  if (view === 'review') {
    const isPanelsValid =
      currentResult.hasDamage === 'no' ||
      (currentResult.hasDamage === 'yes' &&
        Number(currentResult.panelCount) > 0 &&
        currentResult.panels.every(
          (p) => p.name.trim() !== '' && p.damageType.trim() !== ''
        ));

    const handleConfirmArea = () => {
      const updated = {
        ...results,
        [currentArea.id]: {
          ...currentResult,
          completed: true,
        },
      };
      setResults(updated);

      const nextUnfinished = INSPECTION_AREAS.findIndex(
        (a, idx) => idx > activeIndex && !updated[a.id]?.completed
      );
      if (nextUnfinished !== -1) {
        openAreaCamera(nextUnfinished);
      } else {
        setView('summary');
      }
    };

    return (
      <div className="min-h-dvh bg-[#F7F7F7] flex flex-col justify-between">
        <div>
          <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
            <div className="max-w-3xl mx-auto px-4 md:px-6 h-14 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setView('list')}
                className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
              >
                <ArrowLeft size={20} />
              </button>
              <h1 className="text-[16px] font-bold text-gray-900">
                {currentArea.title}
              </h1>
            </div>
          </header>

          <div className="max-w-3xl w-full mx-auto px-4 md:px-6 py-4 space-y-3.5">
            <div className="relative h-44 rounded-2xl overflow-hidden bg-gray-800 shadow-2xs">
              <img
                src="/images/kendaraan.png"
                alt={currentArea.title}
                className="w-full h-full object-cover"
              />
              <div
                className="bg-black/25 flex items-center justify-center"
                style={{ position: 'absolute', inset: 0 }}
              >
                <span className="w-11 h-11 rounded-full bg-black/55 text-white flex items-center justify-center">
                  <Play size={20} fill="white" />
                </span>
              </div>
              <span
                className="bg-black/65 text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                style={{ position: 'absolute', bottom: '10px', right: '12px' }}
              >
                {formatTimer(currentResult.durationSec)}
              </span>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100">
              <p className="text-[13.5px] font-medium text-gray-900 mb-3">
                {currentArea.question}
                <span className="text-[#D32F2F]">*</span>
              </p>

              <div className="flex items-center gap-8">
                <button
                  type="button"
                  onClick={() => updateCurrentResult({ hasDamage: 'yes' })}
                  className="flex items-center gap-2.5 cursor-pointer"
                >
                  <span
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      currentResult.hasDamage === 'yes'
                        ? 'border-[#F5A623]'
                        : 'border-gray-300'
                    }`}
                  >
                    {currentResult.hasDamage === 'yes' && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#F5A623]" />
                    )}
                  </span>
                  <span className="text-[13.5px] text-gray-900">
                    {currentArea.yesLabel}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    updateCurrentResult({
                      hasDamage: 'no',
                      panelCount: '',
                      panels: [],
                    })
                  }
                  className="flex items-center gap-2.5 cursor-pointer"
                >
                  <span
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      currentResult.hasDamage === 'no'
                        ? 'border-[#F5A623]'
                        : 'border-gray-300'
                    }`}
                  >
                    {currentResult.hasDamage === 'no' && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#F5A623]" />
                    )}
                  </span>
                  <span className="text-[13.5px] text-gray-900">
                    {currentArea.noLabel}
                  </span>
                </button>
              </div>
            </div>

            {currentResult.hasDamage === 'yes' && (
              <>
                <FloatingInput
                  label="Jumlah panel yang rusak"
                  inputMode="numeric"
                  value={currentResult.panelCount}
                  onChange={handlePanelCountChange}
                  required
                />

                {currentResult.panels.map((panel, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl p-4 shadow-2xs border border-gray-100 space-y-3"
                  >
                    <FloatingInput
                      label={`Nama Panel ${idx + 1}`}
                      value={panel.name}
                      onChange={(val) =>
                        updatePanelField(idx, { name: val })
                      }
                      required
                    />

                    <FloatingInput
                      label="Keterangan (penyok/baret/dsb)"
                      value={panel.damageType}
                      onChange={(val) =>
                        updatePanelField(idx, { damageType: val })
                      }
                      required
                    />

                    <div>
                      <p className="text-[13px] font-medium text-gray-900 mb-2">
                        Rekam bagian kerusakan
                      </p>

                      <div className="grid grid-cols-2 gap-3">
                        {panel.videoRecorded ? (
                          <div className="relative h-24 rounded-xl overflow-hidden bg-gray-800">
                            <img
                              src="/images/kendaraan.png"
                              alt="Video Kerusakan"
                              className="w-full h-full object-cover"
                            />
                            <div
                              className="bg-black/25 flex items-center justify-center"
                              style={{ position: 'absolute', inset: 0 }}
                            >
                              <span className="w-8 h-8 rounded-full bg-black/55 text-white flex items-center justify-center">
                                <Play size={14} fill="white" />
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                updatePanelField(idx, { videoRecorded: false })
                              }
                              className="w-5 h-5 rounded-full bg-[#D32F2F] text-white flex items-center justify-center cursor-pointer"
                              style={{
                                position: 'absolute',
                                top: '6px',
                                right: '6px',
                              }}
                            >
                              <X size={11} strokeWidth={3} />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setCameraMode({
                                type: 'damage_video',
                                panelIdx: idx,
                              });
                              setRecordState('idle');
                              setElapsedSec(0);
                              setView('camera');
                            }}
                            className="h-24 rounded-xl bg-[#FFF6E5] hover:bg-[#ffefd1] border border-dashed border-[#F5A623] flex flex-col items-center justify-center gap-1 text-[#F5A623] transition cursor-pointer"
                          >
                            <Video size={20} />
                            <span className="text-[11.5px] font-medium">
                              Ambil Video
                            </span>
                          </button>
                        )}

                        {panel.photoCaptured ? (
                          <div className="relative h-24 rounded-xl overflow-hidden bg-gray-800">
                            <img
                              src="/images/kendaraan.png"
                              alt="Foto Kerusakan"
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updatePanelField(idx, { photoCaptured: false })
                              }
                              className="w-5 h-5 rounded-full bg-[#D32F2F] text-white flex items-center justify-center cursor-pointer"
                              style={{
                                position: 'absolute',
                                top: '6px',
                                right: '6px',
                              }}
                            >
                              <X size={11} strokeWidth={3} />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setCameraMode({
                                type: 'damage_photo',
                                panelIdx: idx,
                              });
                              setRecordState('idle');
                              setView('camera');
                            }}
                            className="h-24 rounded-xl bg-[#FFF6E5] hover:bg-[#ffefd1] border border-dashed border-[#F5A623] flex flex-col items-center justify-center gap-1 text-[#F5A623] transition cursor-pointer"
                          >
                            <Camera size={20} />
                            <span className="text-[11.5px] font-medium">
                              Ambil Foto
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>

        <div className="bg-white border-t border-gray-100 px-4 md:px-6 py-4 mt-6 sticky bottom-0 z-30">
          <div className="max-w-3xl mx-auto grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => openAreaCamera(activeIndex)}
              className="h-[46px] rounded-xl bg-[#FFF4E0] hover:bg-[#ffecd0] text-[#F5A623] font-semibold text-[14px] transition cursor-pointer"
            >
              Rekam Ulang
            </button>

            <button
              type="button"
              disabled={!isPanelsValid}
              onClick={handleConfirmArea}
              className={`h-[46px] rounded-xl font-semibold text-[14px] text-white transition cursor-pointer ${
                isPanelsValid
                  ? 'bg-[#F5A623] hover:bg-[#e59819]'
                  : 'bg-[#D6D6D6] cursor-not-allowed'
              }`}
            >
              {isClaimMode ? 'Simpan' : 'Lanjutkan'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ==========================================================================
   * LAYAR 4: RINGKASAN INSPEKSI KENDARAAN
   * ======================================================================== */
  if (view === 'summary') {
    const handleSaveAndContinue = () => {
      if (isClaimMode) {
        setClaimSubmitModal('confirm');
        return;
      }

      const nextParams = new URLSearchParams(searchParams.toString());
      const totalDamagedPanels = INSPECTION_AREAS.reduce((acc, area) => {
        const res = results[area.id];
        if (res?.hasDamage === 'yes') {
          return acc + (Number(res.panelCount) || res.panels.length || 0);
        }
        return acc;
      }, 0);
      nextParams.set('panelRusak', String(totalDamagedPanels));
      router.push(
        `/asuransi/kendaraan/${product.id}/beli/konfirmasi?${nextParams.toString()}`
      );
    };

    return (
      <div className="min-h-dvh bg-[#F7F7F7] flex flex-col justify-between">
        <div>
          <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
            <div className="max-w-3xl mx-auto px-4 md:px-6 h-14 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setView('list')}
                className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
              >
                <ArrowLeft size={20} />
              </button>
              <h1 className="text-[16px] font-bold text-gray-900">
                Ringkasan Inspeksi Kendaraan
              </h1>
            </div>
          </header>

          <div className="max-w-3xl w-full mx-auto px-4 md:px-6 py-4">
            <h2 className="text-[15px] font-bold text-gray-900">
              Ringkasan Inspeksi
            </h2>
            <p className="text-[12.5px] text-gray-600 mt-1 mb-4 leading-relaxed">
              Periksa kembali rekaman video dan penandaan kerusakan sebelum
              menyimpan hasil rekaman inspeksi kendaraan.
            </p>

            <div className="space-y-3">
              {INSPECTION_AREAS.map((area, idx) => {
                const res = results[area.id];
                const hasDamage = res?.hasDamage === 'yes';
                const panelCount =
                  Number(res?.panelCount) || res?.panels.length || 0;

                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => openAreaReview(idx)}
                    className="w-full bg-white hover:bg-gray-50/80 rounded-2xl p-3.5 shadow-2xs border border-gray-100 flex items-center justify-between gap-3 text-left transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="relative w-14 h-12 rounded-xl overflow-hidden bg-gray-800 shrink-0">
                        <img
                          src="/images/kendaraan.png"
                          alt={area.title}
                          className="w-full h-full object-cover"
                        />
                        <div
                          className="bg-black/25 flex items-center justify-center"
                          style={{ position: 'absolute', inset: 0 }}
                        >
                          <span className="w-6 h-6 rounded-full bg-black/55 text-white flex items-center justify-center">
                            <Play size={11} fill="white" />
                          </span>
                        </div>
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-[14.5px] font-bold text-gray-900">
                          {area.summaryTitle}
                        </h3>

                        {hasDamage ? (
                          <div className="flex flex-wrap items-center gap-2 mt-1">
                            <span className="text-[12px] font-medium text-[#D32F2F]">
                              Kerusakan ditandai
                            </span>
                            <span className="inline-flex items-center gap-1 text-[12px] font-medium text-gray-800">
                              <span className="relative inline-flex items-center justify-center">
                                <Bookmark
                                  size={14}
                                  className="text-[#F5A623] fill-[#F5A623]"
                                />
                                <span
                                  className="w-1.5 h-1.5 rounded-full bg-[#D32F2F]"
                                  style={{
                                    position: 'absolute',
                                    top: '-2px',
                                    right: '-2px',
                                  }}
                                />
                              </span>
                              <span>{panelCount} Panel</span>
                            </span>
                          </div>
                        ) : (
                          <p className="text-[12px] font-medium text-[#2E7D32] mt-1">
                            Tidak ada kerusakan
                          </p>
                        )}
                      </div>
                    </div>

                    <span className="w-7 h-7 rounded-full bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center shrink-0">
                      <Check size={15} strokeWidth={2.5} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="bg-white border-t border-gray-100 px-4 md:px-6 py-4 mt-6 sticky bottom-0 z-30">
          <div className="max-w-3xl mx-auto">
            {isClaimMode ? (
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => router.push('/profil/polis')}
                  className="h-[48px] rounded-xl bg-[#FFF4E0] hover:bg-[#ffecd0] text-[#F5A623] font-semibold text-[14px] transition cursor-pointer"
                >
                  Batalkan Pengajuan
                </button>
                <button
                  type="button"
                  onClick={handleSaveAndContinue}
                  className="h-[48px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14px] transition cursor-pointer"
                >
                  Kirim Pengajuan
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleSaveAndContinue}
                className="w-full h-[48px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14.5px] transition cursor-pointer"
              >
                Simpan dan Lanjut
              </button>
            )}
          </div>
        </div>

        {/* Modal Konfirmasi Kirim Pengajuan Klaim (Kirim Pengajuan.png) */}
        {claimSubmitModal === 'confirm' && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-5">
            <div className="w-full max-w-[330px] bg-white rounded-3xl p-6 text-center shadow-xl">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full border-[3px] border-[#D81B60] flex items-center justify-center">
                <span className="text-[28px] font-bold text-[#F5A623] leading-none">
                  i
                </span>
              </div>

              <h3 className="text-[16.5px] font-bold text-gray-900 mb-2">
                Kirim Pengajuan Klaim
              </h3>

              <p className="text-[12.5px] text-gray-700 leading-relaxed">
                Pastikan data yang diunggah sudah benar.
              </p>
              <p className="text-[12.5px] text-gray-700 mt-3 mb-6">
                Kirim pengajuan klaim?
              </p>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setClaimSubmitModal('none')}
                  className="h-[42px] rounded-xl bg-[#FFF4E0] hover:bg-[#ffecd0] text-[#F5A623] font-semibold text-[13.5px] transition cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={() => setClaimSubmitModal('success')}
                  className="h-[42px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[13.5px] transition cursor-pointer"
                >
                  Ya, Kirim
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal Pengajuan Klaim Terkirim (Pengajuan Terkirim.png) */}
        {claimSubmitModal === 'success' && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-5">
            <div className="w-full max-w-[330px] bg-white rounded-3xl p-6 text-center shadow-xl">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full border-[3px] border-[#D81B60] flex items-center justify-center">
                <Check size={30} className="text-[#F5A623]" strokeWidth={2.8} />
              </div>

              <h3 className="text-[16.5px] font-bold text-gray-900 mb-2.5">
                Pengajuan Klaim Terkirim
              </h3>

              <p className="text-[12.5px] text-gray-700 leading-relaxed">
                Mohon untuk segera mengirimkan Dokumen Asli ke alamat kantor
                ACA :
              </p>

              <p className="text-[12.5px] font-bold text-gray-900 leading-snug mt-3 mb-6">
                Wisma Asia Lt 10,12–15 Jl. Let. Jend. S.Parman Kav 79 Slipi,
                Jakarta.
              </p>

              <button
                type="button"
                onClick={() => router.push('/profil/polis')}
                className="px-6 h-[42px] rounded-xl bg-[#FFF4E0] hover:bg-[#ffecd0] text-[#F5A623] font-semibold text-[13.5px] transition cursor-pointer"
              >
                Lihat Klaim Saya
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  /* ==========================================================================
   * LAYAR 1: DAFTAR REKAMAN WAJIB
   * ======================================================================== */
  const allCompleted = INSPECTION_AREAS.every((a) => results[a.id]?.completed);

  const handleNextStep = () => {
    const firstPending = INSPECTION_AREAS.findIndex(
      (a) => !results[a.id]?.completed
    );
    if (firstPending !== -1) {
      openAreaCamera(firstPending);
    } else {
      setView('summary');
    }
  };

  return (
    <div className="min-h-dvh bg-[#F7F7F7] flex flex-col justify-between">
      <div>
        <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
          <div className="max-w-3xl mx-auto px-4 md:px-6 h-14 flex items-center gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="p-1 -ml-1 text-gray-900 hover:opacity-75 cursor-pointer"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-[16px] font-bold text-gray-900">
              Inspeksi Kendaraan
            </h1>
          </div>
        </header>

        <div className="max-w-3xl w-full mx-auto px-4 md:px-6 py-4">
          <h2 className="text-[15px] font-bold text-gray-900">
            Daftar Rekaman Wajib
          </h2>
          <p className="text-[12.5px] text-gray-600 mt-1 mb-4 leading-relaxed">
            Rekam video dari berbagai area di bawah ini dengan jelas untuk
            mengajuan Permohonan Klaim Asuransi Kendaraan Anda
          </p>

          <div className="space-y-3">
            {INSPECTION_AREAS.map((area, idx) => {
              const res = results[area.id];
              const isDone = !!res?.completed;
              const hasDamage = res?.hasDamage === 'yes';
              const panelCount =
                Number(res?.panelCount) || res?.panels.length || 0;

              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() =>
                    isDone ? openAreaReview(idx) : openAreaCamera(idx)
                  }
                  className="w-full bg-white hover:bg-gray-50/80 rounded-2xl p-4 shadow-2xs border border-gray-100 flex items-center justify-between gap-3 text-left transition cursor-pointer"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                        isDone
                          ? 'bg-[#E8F5E9] text-[#2E7D32]'
                          : 'bg-[#FFF4E0] text-[#F5A623]'
                      }`}
                    >
                      {isDone ? <Check size={20} /> : <Video size={20} />}
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-[14.5px] font-bold text-gray-900">
                        {area.title}
                      </h3>
                      <p className="text-[11.5px] text-gray-500 mt-0.5 leading-snug">
                        {area.description}
                      </p>

                      {isDone && (
                        <div className="mt-1.5">
                          {hasDamage ? (
                            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#D32F2F]">
                              <span>Kerusakan ditandai</span>
                              <span className="text-gray-800">
                                • {panelCount} Panel
                              </span>
                            </span>
                          ) : (
                            <span className="text-[11.5px] font-semibold text-[#2E7D32]">
                              Tidak ada kerusakan
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <span
                    className={`text-[11px] font-medium px-3 py-1.5 rounded-lg shrink-0 ${
                      isDone
                        ? 'bg-[#E8F5E9] text-[#2E7D32]'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {isDone ? 'Selesai' : 'Belum Mulai'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-white border-t border-gray-100 px-4 md:px-6 py-4 mt-6 sticky bottom-0 z-30">
        <div className="max-w-3xl mx-auto">
          <button
            type="button"
            onClick={handleNextStep}
            className="w-full h-[48px] rounded-xl bg-[#F5A623] hover:bg-[#e59819] text-white font-semibold text-[14.5px] transition cursor-pointer"
          >
            {allCompleted ? 'Lanjutkan' : 'Mulai Rekam'}
          </button>
        </div>
      </div>
    </div>
  );
}

function FloatingInput({
  label,
  value,
  onChange,
  inputMode,
  required = false,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
  required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const showFloatingLabel = focused || value.length > 0;

  return (
    <div className="relative bg-white rounded-xl px-4 h-[54px] border border-gray-200 focus-within:border-[#D81B60] flex flex-col justify-center transition-colors">
      {showFloatingLabel ? (
        <label className="block text-[10.5px] text-gray-400 leading-none mb-1">
          {label}
          {required && <span className="text-[#D32F2F]">*</span>}
        </label>
      ) : (
        <span className="pointer-events-none text-[13.5px] text-gray-500">
          {label}
          {required && <span className="text-[#D32F2F]">*</span>}
        </span>
      )}

      <input
        type="text"
        inputMode={inputMode}
        value={value}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className={`w-full text-[13.5px] font-medium text-gray-900 focus:outline-none bg-transparent ${
          !showFloatingLabel ? 'absolute inset-0 px-4 opacity-0' : ''
        }`}
      />
    </div>
  );
}

export default function InspeksiKendaraanPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#F7F7F7]" />}>
      <InspeksiKendaraanContent />
    </Suspense>
  );
}