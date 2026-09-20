import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ReactNode,
} from 'react';

import {
  AnimatePresence,
  motion,
  type Variants,
} from 'framer-motion';

import {
  Activity,
  Bell,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  CloudSun,
  Clock3,
  Flame,
  FolderKanban,
  Image as ImageIcon,
  ListTodo,
  MoreHorizontal,
  Play,
  Plus,
  Search,
  Shield,
  Sparkles,
  Target,
  Trophy,
  Upload,
  UserRound,
  Video,
} from 'lucide-react';

import {
  tasks as lifeosTasks,
  goals,
  projects,
  skills,
  profile,
} from '../../data/lifeosData';
import { getAuthHeaders } from '../../auth/session';

/* =========================================================
   TYPES
========================================================= */

type BackgroundMedia = {
  type: 'image' | 'video';
  data: string;
  name?: string;
};

/* =========================================================
   STORAGE
========================================================= */

const BACKGROUND_STORAGE_KEY =
  'lifeos_command_center_background';

const PROFILE_IMAGE_STORAGE_KEY =
  'lifeos_profile_image';

/* =========================================================
   CINEMATIC ANIMATION
========================================================= */

const cinematicContainerVariants: Variants = {
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.08,
      duration: 0.35,
    },
  },

  hidden: {
    opacity: 0,
    scale: 1.04,
    transition: {
      staggerChildren: 0.035,
      staggerDirection: -1,
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const cinematicItemVariants: Variants = {
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    y: 0,
    rotateX: 0,
    rotateY: 0,
    filter: 'blur(0px)',

    transition: {
      type: 'spring',
      stiffness: 180,
      damping: 18,
      mass: 0.8,
    },
  },

  hidden: {
    opacity: 0,
    scale: 0.72,
    x: 0,
    y: -35,
    rotateX: -8,
    rotateY: 5,
    filter: 'blur(10px)',

    transition: {
      duration: 0.42,
      ease: [0.4, 0, 1, 1],
    },
  },
};

/* =========================================================
   PROGRESS RING
========================================================= */

function ProgressRing({
  value,
  size = 100,
  stroke = 8,
}: {
  value: number;
  size?: number;
  stroke?: number;
}) {
  const radius = (size - stroke) / 2;

  const circumference =
    2 * Math.PI * radius;

  const safeValue = Math.min(
    100,
    Math.max(0, value),
  );

  const offset =
    circumference -
    (safeValue / 100) *
      circumference;

  return (
    <div
      className="relative"
      style={{
        width: size,
        height: size,
      }}
    >
      <svg
        width={size}
        height={size}
        className="-rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.10)"
          strokeWidth={stroke}
        />

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={
            circumference
          }
          strokeDashoffset={offset}
          className="text-cyan-400 transition-all duration-700"
        />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xl font-semibold">
          {Math.round(safeValue)}%
        </span>
      </div>
    </div>
  );
}

/* =========================================================
   GLASS CARD
========================================================= */

function GlassCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={cinematicItemVariants}
      className={`
        rounded-2xl
        border
        border-white/[0.14]
        bg-black/[0.28]
        backdrop-blur-2xl
        shadow-2xl
        shadow-black/30
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}

/* =========================================================
   COMMAND CENTER
========================================================= */

function CommandCenter() {
  /* =======================================================
     CLOCK
  ======================================================= */

  const [currentTime, setCurrentTime] =
    useState(new Date());

  /* =======================================================
     PROFILE
  ======================================================= */

  const [showProfile, setShowProfile] =
    useState(false);

  const [profileImage, setProfileImage] =
    useState<string | undefined>(
      profile.profileImage,
    );

  /* =======================================================
     BACKGROUND
  ======================================================= */

  const [
    backgroundMedia,
    setBackgroundMedia,
  ] = useState<BackgroundMedia | null>(
    () => {
      try {
        const saved =
          localStorage.getItem(
            BACKGROUND_STORAGE_KEY,
          );

        if (!saved) {
          return null;
        }

        const parsed =
          JSON.parse(saved);

        /*
         * Old versions may have stored
         * a video Object URL in localStorage.
         * Object URLs are invalid after refresh,
         * so ignore old saved videos.
         */

        if (
          parsed?.type ===
            'video' &&
          parsed?.data?.startsWith(
            'blob:',
          )
        ) {
          return null;
        }

        if (
          parsed?.type ===
            'image' &&
          typeof parsed?.data ===
            'string'
        ) {
          return parsed;
        }

        return null;
      } catch {
        return null;
      }
    },
  );

  /* =======================================================
     IMMERSIVE MODE
  ======================================================= */

  const [
    immersiveMode,
    setImmersiveMode,
  ] = useState(false);

  /* =======================================================
     FILE INPUTS
  ======================================================= */

  const backgroundInputRef =
    useRef<HTMLInputElement | null>(
      null,
    );

  const profileInputRef =
    useRef<HTMLInputElement | null>(
      null,
    );

  const backgroundVideoRef =
    useRef<HTMLVideoElement | null>(
      null,
    );

  /* =======================================================
     CLOCK EFFECT
  ======================================================= */

  useEffect(() => {
    const timer =
      window.setInterval(() => {
        setCurrentTime(
          new Date(),
        );
      }, 1000);

    return () => {
      window.clearInterval(timer);
    };
  }, []);

  /* =======================================================
     LOAD PROFILE IMAGE
  ======================================================= */

  useEffect(() => {
    const saved =
      localStorage.getItem(
        PROFILE_IMAGE_STORAGE_KEY,
      );

    if (saved) {
      setProfileImage(saved);
    }
  }, []);

  /* =======================================================
     SAVE PROFILE IMAGE
  ======================================================= */

  useEffect(() => {
    if (!profileImage) {
      return;
    }

    try {
      localStorage.setItem(
        PROFILE_IMAGE_STORAGE_KEY,
        profileImage,
      );
    } catch (error) {
      console.error(
        'Unable to save profile image:',
        error,
      );
    }
  }, [profileImage]);

  /* =======================================================
     SAVE IMAGE BACKGROUND ONLY
========================================================= */

  useEffect(() => {
    if (!backgroundMedia) {
      localStorage.removeItem(
        BACKGROUND_STORAGE_KEY,
      );

      return;
    }

    /*
     * Only images are stored in
     * localStorage.
     *
     * Videos use temporary Object URLs.
     */

    if (
      backgroundMedia.type ===
      'image'
    ) {
      try {
        localStorage.setItem(
          BACKGROUND_STORAGE_KEY,
          JSON.stringify(
            backgroundMedia,
          ),
        );
      } catch (error) {
        console.error(
          'Unable to save background image:',
          error,
        );

        alert(
          'This image is too large to save in browser storage.',
        );
      }
    }
  }, [backgroundMedia]);

  /* =======================================================
     VIDEO AUTOPLAY
  ======================================================= */

  useEffect(() => {
    if (
      !backgroundMedia ||
      backgroundMedia.type !==
        'video'
    ) {
      return;
    }

    const video =
      backgroundVideoRef.current;

    if (!video) {
      return;
    }

    video.muted = true;
    video.loop = true;
    video.playsInline = true;

    const playVideo = async () => {
      try {
        await video.play();
      } catch (error) {
        console.warn(
          'Background video autoplay was blocked:',
          error,
        );
      }
    };

    if (
      video.readyState >= 2
    ) {
      void playVideo();
    } else {
      video.addEventListener(
        'loadeddata',
        playVideo,
        {
          once: true,
        },
      );
    }

    return () => {
      video.removeEventListener(
        'loadeddata',
        playVideo,
      );
    };
  }, [backgroundMedia]);

  /* =======================================================
     CLEAN UP VIDEO OBJECT URL
  ======================================================= */

  useEffect(() => {
    return () => {
      if (
        backgroundMedia?.type ===
          'video' &&
        backgroundMedia.data.startsWith(
          'blob:',
        )
      ) {
        URL.revokeObjectURL(
          backgroundMedia.data,
        );
      }
    };
  }, [backgroundMedia]);

  /* =======================================================
     KEYBOARD CONTROL
  ======================================================= */

  useEffect(() => {
    const handleKeyDown = (
      event: KeyboardEvent,
    ) => {
      if (!immersiveMode) {
        return;
      }

      if (
        event.code === 'Space' ||
        event.code === 'Enter' ||
        event.code === 'Escape'
      ) {
        event.preventDefault();

        setImmersiveMode(false);
      }
    };

    window.addEventListener(
      'keydown',
      handleKeyDown,
    );

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown,
      );
    };
  }, [immersiveMode]);
  useEffect(() => {
  window.dispatchEvent(
    new CustomEvent('lifeos:immersive', {
      detail: {
        enabled: immersiveMode,
      },
    }),
  );
}, [immersiveMode]);

  /* =======================================================
     PROFILE IMAGE UPLOAD
  ======================================================= */

  const handleProfileImage = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const file =
      event.target.files?.[0];

    if (!file) {
      return;
    }

    if (
      !file.type.startsWith(
        'image/',
      )
    ) {
      alert(
        'Please select an image file.',
      );

      event.target.value = '';

      return;
    }

    const reader =
      new FileReader();

    reader.onload = () => {
      if (
        typeof reader.result ===
        'string'
      ) {
        setProfileImage(
          reader.result,
        );
      }
    };

    reader.readAsDataURL(file);

    event.target.value = '';
  };

  /* =======================================================
     BACKGROUND UPLOAD
  ======================================================= */

  const handleBackgroundUpload = async (
  event: ChangeEvent<HTMLInputElement>,
) => {
  const file = event.target.files?.[0];

  if (!file) {
    return;
  }

  const isImage = file.type.startsWith('image/');
  const isVideo = file.type.startsWith('video/');

  if (!isImage && !isVideo) {
    alert('Please select an image or video file.');
    event.target.value = '';
    return;
  }

  if (file.size > 100 * 1024 * 1024) {
    alert('Please choose a file smaller than 100 MB.');
    event.target.value = '';
    return;
  }

  try {
    const formData = new FormData();

    formData.append('file', file);
    formData.append('mediaType', 'command-center');

    const response = await fetch(
      'http://localhost:4000/api/media/upload',
      {
        method: 'POST',
        headers: {
          ...getAuthHeaders(),
        },
        body: formData,
      },
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error || 'Background upload failed.',
      );
    }

    setBackgroundMedia({
      type: isVideo ? 'video' : 'image',
      data: data.url,
      name: file.name,
    });

    alert('Background uploaded successfully.');
  } catch (error) {
    console.error(
      'Background upload failed:',
      error,
    );

    alert(
      error instanceof Error
        ? error.message
        : 'Background upload failed.',
    );
  } finally {
    event.target.value = '';
  }
};

    /* =====================================================
       IMAGE
    ===================================================== */

    const reader =
      new FileReader();

    reader.onload = () => {
      if (
        typeof reader.result !==
        'string'
      ) {
        return;
      }

      setBackgroundMedia({
        type: 'image',
        data: reader.result,
        name: file.name,
      });
    };

    reader.onerror = () => {
      alert(
        'Unable to read this image.',
      );
    };

    reader.readAsDataURL(file);

    event.target.value = '';
  };

  /* =======================================================
     REMOVE BACKGROUND
  ======================================================= */

  const removeBackground = () => {
    if (
      backgroundMedia?.type ===
        'video' &&
      backgroundMedia.data.startsWith(
        'blob:',
      )
    ) {
      URL.revokeObjectURL(
        backgroundMedia.data,
      );
    }

    setBackgroundMedia(null);

    localStorage.removeItem(
      BACKGROUND_STORAGE_KEY,
    );
  };

  /* =======================================================
     ENTER IMMERSIVE MODE
  ======================================================= */

  const enterImmersiveMode = () => {
    if (!backgroundMedia) {
      alert(
        'Upload an image or video background first.',
      );

      setShowProfile(true);

      return;
    }

    setShowProfile(false);

    setImmersiveMode(true);

    /*
     * Explicitly start video when
     * entering immersive mode.
     */

    window.setTimeout(() => {
      const video =
        backgroundVideoRef.current;

      if (video) {
        video.muted = true;

        void video
          .play()
          .catch(() => {
            console.warn(
              'Video playback requires user interaction.',
            );
          });
      }
    }, 100);
  };

  /* =======================================================
     METRICS
  ======================================================= */

  const completedTasks =
    lifeosTasks.filter(
      (task) =>
        task.status === 'DONE',
    ).length;

  const totalTasks =
    lifeosTasks.length;

  const taskProgress =
    totalTasks > 0
      ? Math.round(
          (completedTasks /
            totalTasks) *
            100,
        )
      : 0;

  const activeProjects =
    projects.filter(
      (project) =>
        project.status !==
        'COMPLETED',
    ).length;

  const completedGoals =
    goals.filter(
      (goal) =>
        goal.status ===
        'COMPLETED',
    ).length;

  const totalGoals =
    goals.length;

  const goalProgress =
    totalGoals > 0
      ? Math.round(
          (completedGoals /
            totalGoals) *
            100,
        )
      : 0;

  const averageSkillProgress =
    skills.length > 0
      ? Math.round(
          skills.reduce(
            (sum, skill) =>
              sum +
              Number(
                skill.progress ??
                  0,
              ),
            0,
          ) / skills.length,
        )
      : 0;

  const lifeosProgress =
    Math.round(
      (taskProgress +
        goalProgress +
        averageSkillProgress) /
        3,
    );

  /* =======================================================
     TIME FORMAT
  ======================================================= */

  const timeString =
    currentTime.toLocaleTimeString(
      'en-US',
      {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      },
    );

  const dateString =
    currentTime.toLocaleDateString(
      'en-US',
      {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      },
    );

  /* =======================================================
     MAIN
  ======================================================= */

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-black text-white">
      {/* ===================================================
          BACKGROUND
      =================================================== */}

      {backgroundMedia && (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <motion.div
            animate={{
  scale: immersiveMode ? 1.08 : 1,
}}
            transition={{
              duration: 2.2,
              ease: 'easeInOut',
            }}
            className="absolute inset-0"
          >
            {/* IMAGE */}

            {backgroundMedia.type ===
              'image' && (
              <img
                src={
                  backgroundMedia.data
                }
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}

            {/* VIDEO */}

            {backgroundMedia.type ===
              'video' && (
              <video
                ref={
                  backgroundVideoRef
                }
                key={
                  backgroundMedia.data
                }
                src={
                  backgroundMedia.data
                }
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                controls={false}
                onLoadedMetadata={(
                  event,
                ) => {
                  const video =
                    event.currentTarget;

                  video.muted =
                    true;

                  video
                    .play()
                    .catch(
                      (
                        error,
                      ) => {
                        console.warn(
                          'Unable to start background video:',
                          error,
                        );
                      },
                    );
                }}
                onCanPlay={(
                  event,
                ) => {
                  const video =
                    event.currentTarget;

                  video.muted =
                    true;

                  if (
                    video.paused
                  ) {
                    video
                      .play()
                      .catch(
                        () => {},
                      );
                  }
                }}
                onError={() => {
                  console.error(
                    'LifeOS could not play this video.',
                  );
                }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
          </motion.div>

          {/* =================================================
              NORMAL / IMMERSIVE OVERLAY
          ================================================= */}

          <motion.div
  animate={{
    opacity: immersiveMode ? 0.02 : 0.38,
  }}
  transition={{
    duration: 1.4,
  }}
  className="absolute inset-0 bg-black"
/>
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/55" />

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(0,0,0,0.55)_100%)]" />
        </div>
      )}

      {/* ===================================================
          DEFAULT BACKGROUND
      =================================================== */}

      {!backgroundMedia && (
        <div className="pointer-events-none fixed inset-0 z-0 bg-[#05070b]">
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)',
              backgroundSize:
                '40px 40px',
            }}
          />

          <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-500/[0.035] blur-3xl" />
        </div>
      )}

      {/* ===================================================
          IMMERSIVE MESSAGE
      =================================================== */}

      <AnimatePresence>
        {immersiveMode && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center"
          >
            <div className="text-center text-white">
              <motion.div
                initial={{
                  opacity: 0,
                  y: 15,
                  letterSpacing:
                    '0.2em',
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  letterSpacing:
                    '0.5em',
                }}
                transition={{
                  delay: 0.55,
                  duration: 1,
                }}
                className="text-xs uppercase text-white/60"
              >
                LIFEOS
              </motion.div>

              <motion.div
                initial={{
                  opacity: 0,
                  y: 8,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.9,
                  duration: 0.8,
                }}
                className="mt-4 text-sm text-white/55"
              >
                Press SPACE or ENTER
              </motion.div>
            </div>

            <div className="absolute right-6 top-6 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-[10px] uppercase tracking-wider text-white/45 backdrop-blur-md">
              SPACE / ENTER / ESC
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===================================================
          COMMAND CENTER UI
      =================================================== */}

      <motion.div
        variants={
          cinematicContainerVariants
        }
        animate={
          immersiveMode
            ? 'hidden'
            : 'visible'
        }
        className="relative z-10 min-h-screen w-full"
      >
        {/* =================================================
            HEADER
        ================================================= */}

        <motion.header
          variants={
            cinematicItemVariants
          }
          className="sticky top-0 z-50 border-b border-white/[0.10] bg-black/[0.35] backdrop-blur-2xl"
        >
          <div className="mx-auto flex h-20 max-w-[1800px] items-center gap-6 px-6">
            {/* BRAND */}

            <div className="flex min-w-fit items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                <Sparkles
                  size={19}
                  className="text-cyan-300"
                />
              </div>

              <div>
                <div className="text-sm font-semibold tracking-wide">
                  LifeOS
                </div>

                <div className="text-[10px] uppercase tracking-[0.25em] text-white/40">
                  Command Center
                </div>
              </div>
            </div>

            {/* WELCOME */}

            <div className="hidden md:block">
              <div className="text-xs text-white/45">
                Welcome back
              </div>

              <div className="text-sm font-medium">
                {profile.fullName ||
                  'LifeOS User'}
              </div>
            </div>

            {/* SEARCH */}

            <div className="relative ml-auto hidden w-full max-w-md lg:block">
              <Search
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35"
              />

              <input
                type="text"
                placeholder="Search LifeOS..."
                className="h-11 w-full rounded-xl border border-white/[0.10] bg-black/[0.25] pl-11 pr-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-cyan-400/30"
              />
            </div>

            {/* ACTIVITY */}

            <button
              type="button"
              className="hidden h-10 w-10 items-center justify-center rounded-xl border border-white/[0.10] bg-black/[0.25] text-white/55 transition hover:bg-white/[0.08] hover:text-white md:flex"
            >
              <Activity size={17} />
            </button>

            {/* NOTIFICATIONS */}

            <button
              type="button"
              className="relative hidden h-10 w-10 items-center justify-center rounded-xl border border-white/[0.10] bg-black/[0.25] text-white/55 transition hover:bg-white/[0.08] hover:text-white md:flex"
            >
              <Bell size={17} />

              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-cyan-400" />
            </button>

            {/* TIME */}

            <div className="hidden text-right xl:block">
              <div className="font-mono text-xs text-white/75">
                {timeString}
              </div>

              <div className="text-[10px] text-white/35">
                {dateString}
              </div>
            </div>

            {/* PROFILE */}

            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setShowProfile(
                    (value) =>
                      !value,
                  )
                }
                className="flex items-center gap-2 rounded-xl border border-white/[0.10] bg-black/[0.25] p-1.5 transition hover:bg-white/[0.08]"
              >
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt="Profile"
                    className="h-8 w-8 rounded-lg object-cover"
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/10">
                    <UserRound
                      size={16}
                      className="text-cyan-300"
                    />
                  </div>
                )}

                <ChevronDown
                  size={14}
                  className="mr-1 text-white/40"
                />
              </button>

              {/* PROFILE MENU */}

              <AnimatePresence>
                {showProfile && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: -10,
                      scale: 0.96,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      y: -10,
                      scale: 0.96,
                    }}
                    className="absolute right-0 top-14 w-80 overflow-hidden rounded-2xl border border-white/[0.12] bg-[#090c12]/90 p-3 shadow-2xl backdrop-blur-2xl"
                  >
                    {/* PROFILE */}

                    <div className="mb-3 flex items-center gap-3 rounded-xl bg-white/[0.04] p-3">
                      <button
                        type="button"
                        onClick={() =>
                          profileInputRef.current?.click()
                        }
                        className="group relative h-14 w-14 overflow-hidden rounded-xl"
                      >
                        {profileImage ? (
                          <img
                            src={
                              profileImage
                            }
                            alt="Profile"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-cyan-400/10">
                            <UserRound
                              size={24}
                              className="text-cyan-300"
                            />
                          </div>
                        )}

                        <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition group-hover:opacity-100">
                          <Upload
                            size={15}
                          />
                        </div>
                      </button>

                      <div>
                        <div className="font-medium">
                          {profile.fullName ||
                            'LifeOS User'}
                        </div>

                        <div className="text-xs text-white/40">
                          Personal Command Center
                        </div>
                      </div>
                    </div>

                    <input
                      ref={
                        profileInputRef
                      }
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={
                        handleProfileImage
                      }
                    />

                    {/* BACKGROUND MANAGER */}

                    <div className="mb-3 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
                      <div className="mb-3 flex items-center justify-between">
                        <div>
                          <div className="text-sm font-medium">
                            Command Center Background
                          </div>

                          <div className="mt-1 text-[11px] text-white/35">
                            Image or video
                          </div>
                        </div>

                        {backgroundMedia && (
                          <div className="rounded-full bg-cyan-400/10 px-2 py-1 text-[9px] uppercase tracking-wider text-cyan-300">
                            {
                              backgroundMedia.type
                            }
                          </div>
                        )}
                      </div>

                      {/* PREVIEW */}

                      {backgroundMedia && (
                        <div className="relative mb-3 h-32 overflow-hidden rounded-xl border border-white/[0.08] bg-black">
                          {backgroundMedia.type ===
                            'image' && (
                            <img
                              src={
                                backgroundMedia.data
                              }
                              alt="Command Center background"
                              className="h-full w-full object-cover"
                            />
                          )}

                          {backgroundMedia.type ===
                            'video' && (
                            <video
                              src={
                                backgroundMedia.data
                              }
                              muted
                              loop
                              playsInline
                              controls
                              preload="metadata"
                              className="h-full w-full object-cover"
                            />
                          )}

                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                          <div className="absolute bottom-2 left-3 flex items-center gap-2 text-[10px] text-white/65">
                            {backgroundMedia.type ===
                            'video' ? (
                              <Video
                                size={12}
                              />
                            ) : (
                              <ImageIcon
                                size={12}
                              />
                            )}

                            {backgroundMedia.name ||
                              'Background ready'}
                          </div>
                        </div>
                      )}

                      {/* FILE INPUT */}

                      <input
                        ref={
                          backgroundInputRef
                        }
                        type="file"
                        accept="image/*,video/*"
                        className="hidden"
                        onChange={
                          handleBackgroundUpload
                        }
                      />

                      {/* UPLOAD */}

                      <button
                        type="button"
                        onClick={() =>
                          backgroundInputRef.current?.click()
                        }
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.10] bg-white/[0.035] px-3 py-2.5 text-xs text-white/65 transition hover:border-cyan-400/25 hover:bg-cyan-400/[0.06] hover:text-white"
                      >
                        <Upload
                          size={14}
                        />

                        {backgroundMedia
                          ? 'Change Background'
                          : 'Upload Background'}
                      </button>

                      {/* REMOVE */}

                      {backgroundMedia && (
                        <button
                          type="button"
                          onClick={
                            removeBackground
                          }
                          className="mt-2 w-full rounded-xl border border-red-400/10 bg-red-400/[0.03] px-3 py-2 text-xs text-red-300/70 transition hover:bg-red-400/[0.08] hover:text-red-300"
                        >
                          Remove Background
                        </button>
                      )}

                      {/* DISAPPEAR */}

                      <motion.button
                        whileHover={{
                          scale: 1.02,
                        }}
                        whileTap={{
                          scale: 0.97,
                        }}
                        type="button"
                        onClick={
                          enterImmersiveMode
                        }
                        className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-300/20 bg-cyan-300/[0.08] px-3 py-3 text-xs font-medium text-cyan-100 transition hover:bg-cyan-300/[0.14] hover:shadow-lg hover:shadow-cyan-500/10"
                      >
                        <Play
                          size={14}
                          fill="currentColor"
                        />

                        Disappear
                      </motion.button>

                      <div className="mt-2 text-center text-[9px] text-white/25">
                        UI disappears •
                        Space / Enter returns
                      </div>
                    </div>

                    {/* OTHER OPTIONS */}

                    <div className="space-y-1">
                      <button
                        type="button"
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs text-white/60 transition hover:bg-white/[0.05] hover:text-white"
                      >
                        <UserRound
                          size={15}
                        />

                        My Profile
                      </button>

                      <button
                        type="button"
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs text-white/60 transition hover:bg-white/[0.05] hover:text-white"
                      >
                        <Target
                          size={15}
                        />

                        Career Profile
                      </button>

                      <button
                        type="button"
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs text-white/60 transition hover:bg-white/[0.05] hover:text-white"
                      >
                        <Shield
                          size={15}
                        />

                        Security
                      </button>

                      <button
                        type="button"
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs text-white/60 transition hover:bg-white/[0.05] hover:text-white"
                      >
                        <MoreHorizontal
                          size={15}
                        />

                        Account Settings
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.header>

        {/* =================================================
            DASHBOARD
        ================================================= */}

        <div className="mx-auto max-w-[1800px] px-6 py-8">
          {/* TITLE */}

          <motion.div
            variants={
              cinematicItemVariants
            }
            className="mb-8"
          >
            <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-cyan-300/70">
              <Sparkles size={13} />

              Command Center
            </div>

            <h1 className="text-3xl font-semibold tracking-tight drop-shadow-lg md:text-4xl">
              Your life at a glance.
            </h1>

            <p className="mt-2 max-w-2xl text-sm text-white/55">
              One place to manage your
              tasks, goals, projects,
              skills and personal growth.
            </p>
          </motion.div>

          {/* =================================================
              TOP CARDS
          ================================================= */}

          <div className="grid gap-5 xl:grid-cols-4">
            {/* TODAY */}

            <GlassCard className="p-5 xl:col-span-2">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/45">
                    Today
                  </div>

                  <div className="mt-1 text-xl font-medium">
                    {currentTime.toLocaleDateString(
                      'en-US',
                      {
                        weekday:
                          'long',
                      },
                    )}
                  </div>
                </div>

                <CalendarDays
                  size={20}
                  className="text-cyan-300/80"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-white/[0.06] bg-black/[0.18] p-4">
                  <div className="mb-2 text-white/45">
                    <ListTodo
                      size={17}
                    />
                  </div>

                  <div className="text-2xl font-semibold">
                    {totalTasks}
                  </div>

                  <div className="mt-1 text-[11px] text-white/40">
                    Total tasks
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-black/[0.18] p-4">
                  <div className="mb-2 text-white/45">
                    <CheckCircle2
                      size={17}
                    />
                  </div>

                  <div className="text-2xl font-semibold">
                    {completedTasks}
                  </div>

                  <div className="mt-1 text-[11px] text-white/40">
                    Completed
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-black/[0.18] p-4">
                  <div className="mb-2 text-white/45">
                    <Flame
                      size={17}
                    />
                  </div>

                  <div className="text-2xl font-semibold">
                    {taskProgress}%
                  </div>

                  <div className="mt-1 text-[11px] text-white/40">
                    Progress
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* TIME */}

            <GlassCard className="p-5">
              <div className="mb-5 flex items-center justify-between">
                <div className="text-xs uppercase tracking-wider text-white/45">
                  Current Time
                </div>

                <Clock3
                  size={18}
                  className="text-cyan-300/80"
                />
              </div>

              <div className="font-mono text-3xl font-semibold">
                {timeString}
              </div>

              <div className="mt-3 text-xs text-white/40">
                Local system time
              </div>
            </GlassCard>

            {/* WEATHER */}

            <GlassCard className="p-5">
              <div className="mb-5 flex items-center justify-between">
                <div className="text-xs uppercase tracking-wider text-white/45">
                  Weather
                </div>

                <CloudSun
                  size={20}
                  className="text-cyan-300/80"
                />
              </div>

              <div className="text-3xl font-semibold">
                --
              </div>

              <div className="mt-2 text-sm text-white/45">
                Weather integration
                coming soon
              </div>
            </GlassCard>
          </div>

          {/* =================================================
              QUICK STATS
          ================================================= */}

          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <GlassCard className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-white/40">
                    Active Projects
                  </div>

                  <div className="mt-2 text-3xl font-semibold">
                    {activeProjects}
                  </div>
                </div>

                <FolderKanban
                  size={22}
                  className="text-cyan-300/70"
                />
              </div>
            </GlassCard>

            <GlassCard className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-white/40">
                    Goal Progress
                  </div>

                  <div className="mt-2 text-3xl font-semibold">
                    {goalProgress}%
                  </div>
                </div>

                <Target
                  size={22}
                  className="text-cyan-300/70"
                />
              </div>
            </GlassCard>

            <GlassCard className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-white/40">
                    Skill Progress
                  </div>

                  <div className="mt-2 text-3xl font-semibold">
                    {averageSkillProgress}%
                  </div>
                </div>

                <Shield
                  size={22}
                  className="text-cyan-300/70"
                />
              </div>
            </GlassCard>

            <GlassCard className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-white/40">
                    Achievements
                  </div>

                  <div className="mt-2 text-3xl font-semibold">
                    0
                  </div>
                </div>

                <Trophy
                  size={22}
                  className="text-cyan-300/70"
                />
              </div>
            </GlassCard>
          </div>

          {/* =================================================
              PROGRESS
          ================================================= */}

          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            <GlassCard className="p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/45">
                    LifeOS Progress
                  </div>

                  <div className="mt-1 text-sm text-white/40">
                    Overall personal
                    development
                  </div>
                </div>

                <Sparkles
                  size={18}
                  className="text-cyan-300/70"
                />
              </div>

              <div className="flex items-center justify-center py-4">
                <ProgressRing
                  value={
                    lifeosProgress
                  }
                  size={150}
                  stroke={10}
                />
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                <div>
                  <div className="text-sm font-semibold">
                    {taskProgress}%
                  </div>

                  <div className="text-[10px] text-white/35">
                    Tasks
                  </div>
                </div>

                <div>
                  <div className="text-sm font-semibold">
                    {goalProgress}%
                  </div>

                  <div className="text-[10px] text-white/35">
                    Goals
                  </div>
                </div>

                <div>
                  <div className="text-sm font-semibold">
                    {averageSkillProgress}%
                  </div>

                  <div className="text-[10px] text-white/35">
                    Skills
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* WEEKLY */}

            <GlassCard className="p-6 lg:col-span-2">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/45">
                    Weekly Activity
                  </div>

                  <div className="mt-1 text-sm text-white/40">
                    Your productivity rhythm
                  </div>
                </div>

                <Activity
                  size={18}
                  className="text-cyan-300/70"
                />
              </div>

              <div className="flex h-48 items-end justify-between gap-3">
                {[
                  35,
                  58,
                  42,
                  75,
                  55,
                  82,
                  64,
                ].map(
                  (
                    value,
                    index,
                  ) => (
                    <div
                      key={index}
                      className="flex h-full flex-1 flex-col justify-end gap-2"
                    >
                      <div className="relative flex-1">
                        <div className="absolute inset-x-0 bottom-0 h-full rounded-lg bg-black/[0.18]" />

                        <motion.div
                          initial={{
                            height: 0,
                          }}
                          animate={{
                            height: `${value}%`,
                          }}
                          transition={{
                            duration:
                              0.7,
                            delay:
                              index *
                              0.05,
                          }}
                          className="absolute inset-x-0 bottom-0 rounded-lg bg-cyan-400/30"
                        />
                      </div>

                      <div className="text-center text-[10px] text-white/35">
                        {
                          [
                            'Mon',
                            'Tue',
                            'Wed',
                            'Thu',
                            'Fri',
                            'Sat',
                            'Sun',
                          ][index]
                        }
                      </div>
                    </div>
                  ),
                )}
              </div>
            </GlassCard>
          </div>

          {/* =================================================
              SKILLS + AI
          ================================================= */}

          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            <GlassCard className="p-6 lg:col-span-2">
              <div className="mb-5">
                <div className="text-xs uppercase tracking-wider text-white/45">
                  Skill Development
                </div>

                <div className="mt-1 text-sm text-white/40">
                  Current learning progress
                </div>
              </div>

              <div className="space-y-4">
                {skills
                  .slice(0, 5)
                  .map(
                    (skill) => {
                      const progress =
                        Number(
                          skill.progress ??
                            0,
                        );

                      return (
                        <div
                          key={
                            skill.id ??
                            skill.name
                          }
                        >
                          <div className="mb-2 flex items-center justify-between">
                            <span className="text-xs text-white/65">
                              {
                                skill.name
                              }
                            </span>

                            <span className="text-[10px] text-white/40">
                              {progress}%
                            </span>
                          </div>

                          <div className="h-1.5 overflow-hidden rounded-full bg-black/[0.25]">
                            <motion.div
                              initial={{
                                width: 0,
                              }}
                              animate={{
                                width: `${progress}%`,
                              }}
                              transition={{
                                duration:
                                  0.8,
                              }}
                              className="h-full rounded-full bg-cyan-400/75"
                            />
                          </div>
                        </div>
                      );
                    },
                  )}
              </div>
            </GlassCard>

            {/* AI */}

            <GlassCard className="relative overflow-hidden p-6">
              <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-cyan-400/[0.07] blur-3xl" />

              <div className="relative">
                <div className="mb-5 flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/10">
                    <Sparkles
                      size={17}
                      className="text-cyan-300"
                    />
                  </div>

                  <div>
                    <div className="text-xs uppercase tracking-wider text-white/45">
                      AI Recommendation
                    </div>

                    <div className="text-sm font-medium">
                      Your next move
                    </div>
                  </div>
                </div>

                <p className="text-sm leading-6 text-white/55">
                  Focus on one important
                  task before switching
                  contexts. Consistent
                  small actions compound
                  into significant progress.
                </p>

                <button
                  type="button"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/10 bg-cyan-400/10 px-4 py-3 text-xs text-cyan-200 transition hover:bg-cyan-400/[0.16]"
                >
                  <Sparkles
                    size={14}
                  />

                  Ask LifeOS AI
                </button>
              </div>
            </GlassCard>
          </div>

          {/* =================================================
              QUICK ACCESS
          ================================================= */}

          <GlassCard className="mt-5 p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-wider text-white/45">
                  Quick Access
                </div>

                <div className="mt-1 text-sm text-white/40">
                  Frequently used LifeOS
                  areas
                </div>
              </div>

              <Plus
                size={18}
                className="text-white/30"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: ListTodo,
                  title: 'Tasks',
                  description:
                    'Manage today',
                },
                {
                  icon: FolderKanban,
                  title: 'Projects',
                  description:
                    'Track projects',
                },
                {
                  icon: CalendarDays,
                  title: 'Schedule',
                  description:
                    'Plan your time',
                },
                {
                  icon: Shield,
                  title: 'Cyber Arena',
                  description:
                    'Train security skills',
                },
              ].map(
                ({
                  icon: Icon,
                  title,
                  description,
                }) => (
                  <motion.button
                    variants={
                      cinematicItemVariants
                    }
                    type="button"
                    key={title}
                    whileHover={{
                      scale: 1.015,
                    }}
                    whileTap={{
                      scale: 0.98,
                    }}
                    className="group rounded-xl border border-white/[0.08] bg-black/[0.18] p-4 text-left transition hover:border-cyan-400/20 hover:bg-cyan-400/[0.05]"
                  >
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.05] transition group-hover:bg-cyan-400/10">
                      <Icon
                        size={16}
                        className="text-white/50 transition group-hover:text-cyan-300"
                      />
                    </div>

                    <div className="text-sm font-medium">
                      {title}
                    </div>

                    <div className="mt-1 text-[11px] text-white/35">
                      {description}
                    </div>
                  </motion.button>
                ),
              )}
            </div>
          </GlassCard>

          {/* =================================================
              CYBER ARENA
          ================================================= */}

          <GlassCard className="relative mt-5 overflow-hidden p-6">
            <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-cyan-400/[0.05] blur-3xl" />

            <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/10 bg-cyan-400/[0.06]">
                  <Shield
                    size={22}
                    className="text-cyan-300"
                  />
                </div>

                <div>
                  <div className="text-xs uppercase tracking-wider text-white/40">
                    Cyber Arena
                  </div>

                  <div className="mt-1 text-lg font-medium">
                    Security training
                    environment
                  </div>

                  <div className="mt-1 text-xs text-white/35">
                    Labs, challenges, XP and
                    skill progression
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="rounded-xl border border-cyan-400/15 bg-cyan-400/[0.06] px-5 py-3 text-xs text-cyan-200 transition hover:bg-cyan-400/[0.12]"
              >
                Enter Cyber Arena
              </button>
            </div>
          </GlassCard>

          {/* =================================================
              FOOTER
          ================================================= */}

          <div className="flex items-center justify-between py-8 text-[10px] text-white/25">
            <div>
              LifeOS • Personal Operating
              System
            </div>

            <div>
              Built for your future.
            </div>
          </div>
        </div>
      </motion.div>
    </main>
  );
}

export default CommandCenter;