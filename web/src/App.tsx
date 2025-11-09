// MAIN
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion"

// LIB
import { contrastColor } from "./utils/contrastColor";

// API
import { api } from "./api/fivem";

// TYPES
import type { OptionItem } from "./types/option";

export default function App() {
  const [show, setShow] = useState(false)
  const [hovered, setHovered] = useState<number | null>(null);
  const [eyeActive, setEyeActive] = useState(false);
  const [hoverStyle, setHoverStyle] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
  } | null>(null);
  const [options, setOptions] = useState<OptionItem[]>([]);
  const [disabledKeys, setDisabledKeys] = useState<Record<string, boolean>>({});
  const [, setHoverPos] = useState<number | null>(null);

  const optionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (hovered !== null && optionRefs.current[hovered]) {
      const el = optionRefs.current[hovered];
      const offset = el.offsetTop;
      setHoverPos(offset);
    } else {
      setHoverPos(null);
    }

    if (options.length === 0) {
      setHoverStyle(null);
      setHovered(null);
    } else if (hovered !== null && hovered >= options.length) {
      setHoverStyle(null);
      setHovered(null);
    }
  }, [hovered, options]);

  useEffect(() => {
    api.message("mkst/config", (payload) => {
      const mainColor = payload.color || "#3B82F6";
      const textColor = contrastColor(mainColor);

      document.documentElement.style.setProperty("--main-color", mainColor);
      document.documentElement.style.setProperty("--main-text-color", textColor);
    });

    api.message("mkst/visible", (payload) => {
      setShow(payload.state ? true : false);
      setEyeActive(false);
      setOptions([]);
    });

    api.message("mkst/leftTarget", () => {
      setEyeActive(false);
      setOptions([]);
    });

    api.message("mkst/setTarget", (payload) => {
      setEyeActive(true);

      const newOptions: OptionItem[] = [];

      if (payload.options) {
        for (const type in payload.options) {
          const arr = payload.options[type] as any[];
          arr.forEach((d, idx) => {
            if (d && !d.hide) {
              newOptions.push({
                targetType: type,
                targetId: idx + 1,
                zoneId: null,
                label: d.label || "",
                icon: d.icon || "",
                iconColor: d.iconColor || undefined,
              });
            }
          });
        }
      }

      if (payload.zones) {
        for (let i = 0; i < payload.zones.length; i++) {
          const zoneArr = payload.zones[i] as any[];
          zoneArr.forEach((d, idx) => {
            if (d && !d.hide) {
              newOptions.push({
                targetType: "zones",
                targetId: idx + 1,
                zoneId: i + 1,
                label: d.label || "",
                icon: d.icon || "",
                iconColor: d.iconColor || undefined,
              });
            }
          });
        }
      }

      setOptions(newOptions);
    });

  }, []);

  const makeKey = (o: OptionItem) => `${o.targetType}:${o.targetId}:${o.zoneId ?? 0}`;

  const onClickOption = (opt: OptionItem) => {
    const key = makeKey(opt);
    setDisabledKeys((s) => ({ ...s, [key]: true }));
    api.fetch("select", [opt.targetType, opt.targetId, opt.zoneId]);
    setTimeout(() => setDisabledKeys((s) => ({ ...s, [key]: false })), 120);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{
            opacity: 0, scale: 0.8
          }}
          animate={{
            opacity: 1, scale: 1
          }}
          exit={{
            opacity: 0, scale: 0.8
          }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 flex items-center justify-center select-none"
        >

          <motion.div
            id="eye"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{
              opacity: eyeActive ? 1 : 0.5,
              scale: eyeActive ? 1.1 : 1,
            }}
            style={{
              opacity: eyeActive ? 1 : 0.5
            }}
            transition={{ duration: 0.15 }}
            className="absolute w-[1rem] h-[1rem] rounded-full flex items-center justify-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16">
              <path fill={eyeActive ? "var(--main-color)" : "#ffffff"} fillRule="evenodd" d="M0 8s3-6 8-6s8 6 8 6s-3 6-8 6s-8-6-8-6m1.81.13L1.73 8l.082-.13c.326-.51.806-1.187 1.42-1.856C4.494 4.635 6.12 3.5 8 3.5c1.878 0 3.506 1.135 4.77 2.514A13.7 13.7 0 0 1 14.27 8a14 14 0 0 1-1.502 1.986C11.506 11.365 9.88 12.5 8 12.5c-1.878 0-3.506-1.135-4.77-2.514A13.7 13.7 0 0 1 1.81 8.13M11 8a3 3 0 1 1-2.117-2.868a1.5 1.5 0 1 0 1.985 1.985A3 3 0 0 1 11 8" clipRule="evenodd"></path>
            </svg>
            <svg className="absolute blur-sm" xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16">
              <path fill={eyeActive ? "var(--main-color)" : "#ffffff"} fillRule="evenodd" d="M0 8s3-6 8-6s8 6 8 6s-3 6-8 6s-8-6-8-6m1.81.13L1.73 8l.082-.13c.326-.51.806-1.187 1.42-1.856C4.494 4.635 6.12 3.5 8 3.5c1.878 0 3.506 1.135 4.77 2.514A13.7 13.7 0 0 1 14.27 8a14 14 0 0 1-1.502 1.986C11.506 11.365 9.88 12.5 8 12.5c-1.878 0-3.506-1.135-4.77-2.514A13.7 13.7 0 0 1 1.81 8.13M11 8a3 3 0 1 1-2.117-2.868a1.5 1.5 0 1 0 1.985 1.985A3 3 0 0 1 11 8" clipRule="evenodd"></path>
            </svg>
          </motion.div>

          <div
            id="options-wrapper"
            className="absolute left-[calc(50%+1.5rem)] top-1/2 -translate-y-1/2 flex flex-col"
          >
            <AnimatePresence>
              {hoverStyle && (
                <motion.div
                  layoutId="hover-bg"
                  className="absolute z-0 rounded-md bg-[#161616]/90 border border-white/15 flex items-center"
                  style={{
                    top: hoverStyle.top,
                    left: hoverStyle.left,
                    width: hoverStyle.width,
                    height: hoverStyle.height,
                  }}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{

                    duration: 0.15,
                  }}
                />
              )}
            </AnimatePresence>

            <div className="flex flex-col items-start">
              <AnimatePresence>
                {options.map((opt, idx) => {
                  const key = makeKey(opt);
                  const disabled = disabledKeys[key];

                  return (
                    <motion.div
                      key={key + ':' + idx}
                      ref={(el) => { optionRefs.current[idx] = el }}

                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: hovered === idx ? 1 : 0.5, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{
                        delay: idx * 0.05,
                        duration: 0.3
                      }}

                      onMouseEnter={() => {
                        const el = optionRefs.current[idx];
                        if (!el) return;

                        const parentRect = el.parentElement!.getBoundingClientRect();
                        const rect = el.getBoundingClientRect();

                        setHoverStyle({
                          top: rect.top - parentRect.top,
                          left: rect.left - parentRect.left,
                          width: rect.width,
                          height: rect.height,
                        });

                        setHovered(idx);
                      }}
                      onMouseLeave={() => {
                        setHovered(null);
                        setHoverStyle(null);
                      }}
                      onClick={() => !disabled && onClickOption(opt)}
                      style={{
                        opacity: hovered === idx ? 1 : 0.5,
                        pointerEvents: disabled ? 'none' : 'auto',
                      }}
                      className="relative z-10 inline-flex items-center justify-start gap-2 py-[0.45rem] px-[0.45rem] text-white cursor-pointer transition-opacity duration-150 ease-in-out group"
                    >
                      <div className="w-6 h-6 bg-[#434343]/25 flex items-center justify-center rounded-md border border-white/15 flex-shrink-0 group-hover:bg-[var(--main-color)] transition-colors duration-300">
                        <span className="font-bold text-xs text-white/50 group-hover:text-[var(--main-text-color)] transition duration-300">
                          <i className={`fa ${opt.icon || "fa-question"}`} style={{ color: opt.iconColor || "inherit" }}></i>
                        </span>
                      </div>

                      <span className="text-[0.9rem] font-medium whitespace-nowrap overflow-hidden text-ellipsis">
                        {opt.label}
                      </span>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

          </div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
