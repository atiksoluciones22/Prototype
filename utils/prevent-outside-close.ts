export function preventOutsideClose(open: boolean, onOpenChange: (open: boolean) => void) {
  return {
    open,
    onOpenChange: (newOpen: boolean) => {
      // Only allow the modal to close through explicit actions
      // Clicking outside won't close it
      if (open && !newOpen) {
        // This is a close attempt
        onOpenChange(newOpen)
      }
    },
    // Make sure the modal can't be closed by pressing escape
    onEscapeKeyDown: (event: KeyboardEvent) => {
      event.preventDefault()
    },
    // Prevent closing when clicking outside
    onPointerDownOutside: (event: Event) => {
      event.preventDefault()
    },
    // Prevent interaction with elements outside the modal
    onInteractOutside: (event: Event) => {
      event.preventDefault()
    },
  }
}
