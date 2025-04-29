"use client"

import { useCallback } from "react"

interface UseModalCloseProps {
  open: boolean
  hasChanges: boolean
  onOpenChange: (open: boolean) => void
  onShowConfirmation: () => void
  onClose: () => void
}

export function useModalClose({ open, hasChanges, onOpenChange, onShowConfirmation, onClose }: UseModalCloseProps) {
  const handleOpenChange = useCallback(
    (newOpen: boolean) => {
      // If trying to close and has changes, show confirmation
      if (open && !newOpen && hasChanges) {
        onShowConfirmation()
        return
      }

      // If trying to close and no changes, just close
      if (open && !newOpen) {
        onClose()
        return
      }

      // Otherwise, just update the open state
      onOpenChange(newOpen)
    },
    [open, hasChanges, onOpenChange, onShowConfirmation, onClose],
  )

  return {
    open,
    onOpenChange: handleOpenChange,
    onPointerDownOutside: (e: Event) => e.preventDefault(),
    onEscapeKeyDown: (e: KeyboardEvent) => e.preventDefault(),
    onInteractOutside: (e: Event) => e.preventDefault(),
  }
}
