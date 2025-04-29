"use client"

import React from "react"
import { DayPicker } from "react-day-picker"

import { cn } from "@/lib/utils"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { buttonVariants } from "./button"

export type CalendarProps = React.ComponentProps<typeof DayPicker> & {
  autoClose?: boolean
  onClear?: () => void // Añadir prop para manejar la limpieza del filtro
}

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  autoClose = true,
  onClear, // Desestructurar la nueva prop
  ...props
}: CalendarProps) {
  const originalOnSelect = props.onSelect
  const handleSelect = React.useCallback(
    (
      day: Date | undefined,
      selectedDay: Date | undefined,
      activeModifiers: any,
      e: React.MouseEvent<HTMLButtonElement>,
    ) => {
      if (originalOnSelect) {
        originalOnSelect(day, selectedDay, activeModifiers, e)
      }

      // Close the calendar by finding the closest popover and closing it
      if (autoClose && day) {
        const popover = e.currentTarget.closest('[data-state="open"]')
        if (popover) {
          console.log(popover)
          const closeButton = popover.querySelector('[data-state="open"] button[aria-label="Close"]')
          console.log(closeButton)
          console.log(popover.querySelector("button"))

          if (closeButton) {
            ;(closeButton as HTMLButtonElement).click()
          }
        }
      }
    },
    [originalOnSelect, autoClose],
  )

  const calendarProps = {
    ...props,
    onSelect: handleSelect,
  }

  return (
    <div className="flex flex-col">
      <DayPicker
        mode={props.mode}
        showOutsideDays={showOutsideDays}
        className={cn("p-3 w-full", className)}
        style={{ minWidth: "0" }}
        classNames={{
          months: "flex flex-col gap-2 sm:flex-row space-y-6 sm:space-x-4 sm:space-y-0 w-full",
          month: "!m-0 w-full",
          month_caption: "space-y-4 text-center",
          caption: "flex justify-center pt-1 relative items-center",
          caption_label: "text-sm font-medium text-center",
          nav: "space-x-1 flex items-center",
          button_previous: cn(
            buttonVariants({ variant: "outline" }),
            "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 absolute left-5 top-3",
          ),
          button_next: cn(
            buttonVariants({ variant: "outline" }),
            "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 absolute right-5 top-3",
          ),
          month_grid: "w-full border-collapse space-y-1 mt-2",
          weekdays: "flex",
          weekday: "text-muted-foreground rounded-md w-8 font-normal text-[0.8rem]",
          week: "flex w-full mt-2",
          day: cn(
            "relative p-0 text-center text-sm focus-within:relative focus-within:z-20 [&:has([aria-selected])]:bg-accent [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected].day-range-end)]:rounded-r-md",
            props.mode === "range"
              ? "[&:has(>.day-range-end)]:rounded-r-md [&:has(>.day-range-start)]:rounded-l-md first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md"
              : "[&:has([aria-selected])]:rounded-md",
          ),
          day_button: cn(buttonVariants({ variant: "ghost" }), "h-8 w-8 p-0 font-normal aria-selected:opacity-100"),
          range_start: "day-range-start",
          range_end: "day-range-end",
          selected:
            "bg-blue-600 text-white hover:bg-blue-700 hover:text-white focus:bg-blue-600 focus:text-white rounded-md",
          today: "bg-accent text-accent-foreground rounded-md",
          outside:
            "day-outside text-muted-foreground aria-selected:bg-accent/50 aria-selected:text-muted-foreground opacity-50",
          disabled: "text-muted-foreground opacity-50",
          range_middle: "aria-selected:bg-accent aria-selected:text-accent-foreground",
          hidden: "invisible",
          ...classNames,
        }}
        components={{
          Chevron: (props) => {
            if (props.orientation === "left") {
              return <ChevronLeft className={cn("h-4 w-4", props.className)} {...props} />
            }

            return <ChevronRight className={cn("h-4 w-4", props.className)} {...props} />
          },
        }}
        {...calendarProps}
      />

      {/* Añadir botón para borrar el filtro */}
      {onClear &&
        (props.selected || (props.mode === "range" && props.selected && Object.keys(props.selected).length > 0)) && (
          <button
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              onClear()
            }}
            className="flex items-center justify-center gap-1 text-sm text-blue-600 hover:text-blue-800 mt-2 mx-auto"
          >
            <X size={14} />
            Borrar filtro
          </button>
        )}
    </div>
  )
}
Calendar.displayName = "Calendar"

export { Calendar }
