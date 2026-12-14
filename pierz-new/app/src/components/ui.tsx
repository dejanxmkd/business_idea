import { useLayoutEffect, useRef, type ButtonHTMLAttributes, type ReactNode, type RefObject } from "react"
import { createPortal } from "react-dom"

export function Button({ variant = "primary", size = "default", className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "quiet" | "dark"
  size?: "default" | "small"
}) {
  return <button type="button" className={["ui-button", "ui-button--" + variant, size === "small" ? "ui-button--small" : "", className].join(" ")} {...props} />
}

export function Popup({ anchor, children, onClose, id, label, role = "dialog", initialFocus }: {
  anchor: RefObject<HTMLButtonElement | null>
  children: ReactNode
  onClose: (restoreFocus: boolean) => void
  id: string
  label: string
  role?: "dialog" | "listbox"
  initialFocus: string
}) {
  const panel = useRef<HTMLDivElement>(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useLayoutEffect(() => {
    const element = panel.current
    const trigger = anchor.current
    if (!element || !trigger) return

    function position() {
      if (!element || !trigger) return
      const rect = trigger.getBoundingClientRect()
      const width = Math.min(Math.max(rect.width, role === "dialog" ? 320 : 176), window.innerWidth - 24)
      const above = rect.top - 20
      const below = window.innerHeight - rect.bottom - 20
      const openAbove = below < 300 && above > below
      element.style.width = width + "px"
      element.style.left = Math.max(12, Math.min(rect.left, window.innerWidth - width - 12)) + "px"
      element.style.maxHeight = Math.max(100, openAbove ? above : below) + "px"
      element.style.top = openAbove ? "auto" : (rect.bottom + 8) + "px"
      element.style.bottom = openAbove ? (window.innerHeight - rect.top + 8) + "px" : "auto"
    }
    function outside(event: PointerEvent) {
      if (!element?.contains(event.target as Node) && !trigger?.contains(event.target as Node)) closeRef.current(false)
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault()
        closeRef.current(true)
      }
    }
    position()
    element.querySelector<HTMLElement>(initialFocus)?.focus({ preventScroll: true })
    window.addEventListener("resize", position)
    window.addEventListener("scroll", position, true)
    document.addEventListener("pointerdown", outside)
    document.addEventListener("keydown", escape)
    return () => {
      window.removeEventListener("resize", position)
      window.removeEventListener("scroll", position, true)
      document.removeEventListener("pointerdown", outside)
      document.removeEventListener("keydown", escape)
    }
  }, [anchor, role, initialFocus])

  return createPortal(
    <div id={id} ref={panel} role={role} aria-label={label} className="ui-popup" onBlur={event => {
      const next = event.relatedTarget
      if (next && !event.currentTarget.contains(next) && next !== anchor.current) onClose(false)
    }}>
      {children}
    </div>,
    document.body
  )
}
