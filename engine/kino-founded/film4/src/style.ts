/* Film 4 · Metered — @founded style kit (picture layer).
   Measured 19 Nov 2026 from the three earlier @founded cuts in this workspace with timelineGet (rhythm) and
   projectScreenshot pixel stats (look):
     S3CpFx2l0P "Dario Amodei - founded cut (9:16)", JbcLWXfDsO "Anthropic - the queue (founded, 9:16)",
     Yh8h8tJDym "Anthropic IPO - the blob" (16:9).
   The look itself is rendered by Shot + GradeLayers in ./founded (identical code in all three references). */

export const STYLE = {
  fps: 24,
  frame: { width: 1080, height: 1920 },

  /* RHYTHM — picture-shot durations in frames (102 shots pooled; per-cut medians: Dario 21, queue 28, blob 21) */
  rhythm: {
    shotMedianFrames: 24,      // pooled median 24.5 f ≈ 1.0 s
    shotP10Frames: 14,
    shotP25Frames: 17,
    shotP75Frames: 33,
    shotP90Frames: 41,
    shotMinFrames: 8,          // shortest reference picture shot (Dario cut: "dice, closer")
    interviewHoldFrames: [35, 52] as const, // Dario interview holds (Bloomberg / Dwarkesh / 60 Minutes)
    graphicHoldFrames: 28,     // CARD / SLATE / motion pieces, median
    firstCutFrames: 16,        // time to the first cut (Dario 16, queue 16, blob 21)
    cutsPerSecond: 0.92,       // Dario cut (queue 0.53 incl. long motion pieces)
  },

  /* MOVE — every shot moves; Shot's push */
  move: {
    default: "in" as const,    // Dario cut: 50 in / 7 out / 3 none; queue: 19 in / 12 out
    outShare: 0.25,
    pushRate: 0.035,           // Shot default (scale 1.02 + rate·t), used by most reference shots
  },

  /* LOOK — Shot filter + GradeLayers (do not re-implement; use <Shot>) */
  grade: {
    brightness: 0.86, contrast: 1.07, saturate: 1.06,      // CSS filter on the media
    blackLift: "rgb(15,11,10)",                             // lighten layer -> lifted, warm blacks
    warmOverlay: "rgba(255,150,70,0.07)",                   // overlay
    coolSoftLight: "rgba(40,60,90,0.06)",                   // soft-light
    vignette: "radial-gradient(ellipse 75% 62% at 50% 48%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.42) 100%)",
    dimBrightPlate: 0.8,                                    // Shot dim for white/sky-heavy plates (refs 0.68–0.9)
    measured: {                                             // reference frames, caption band excluded
      meanLuma: [0.2, 0.34], blackFloorP2: [0.05, 0.12], highlightP98: [0.54, 0.83], saturation: [0.14, 0.54],
    },
  },

  /* FRAMING — 9:16, faces high, captions mid-frame */
  framing: { eyeLine: [0.25, 0.32] as const, captionBand: [0.44, 0.54] as const },
} as const;
