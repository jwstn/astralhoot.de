import EmblaCarousel from "embla-carousel"
import type { EmblaOptionsType } from "embla-carousel"

import { carouselDotVariants } from "./variants"

const initCarousel = (root: HTMLElement) => {
	if (root.dataset.emblaInitialized === "true") return
	root.dataset.emblaInitialized = "true"

	const viewport = root.querySelector<HTMLElement>("[data-carousel-viewport]")
	const prevButton = root.querySelector<HTMLButtonElement>(
		"[data-carousel-prev]",
	)
	const nextButton = root.querySelector<HTMLButtonElement>(
		"[data-carousel-next]",
	)
	const pagination = root.querySelector<HTMLElement>(
		"[data-carousel-pagination]",
	)
	const dotsContainer = root.querySelector<HTMLElement>("[data-carousel-dots]")
	const scrollbarContainer = root.querySelector<HTMLElement>(
		"[data-carousel-scrollbar]",
	)
	const scrollbar = scrollbarContainer?.querySelector<HTMLInputElement>(
		'input[type="range"]',
	)

	if (!viewport) return

	const breakpoint = root.dataset.dragFreeBreakpoint === "md" ? 768 : 576
	const dragFreeAttr = root.dataset.dragFree
	const dragFree = dragFreeAttr === undefined ? true : dragFreeAttr === "true"

	const options: EmblaOptionsType = {
		loop: root.dataset.loop === "true",
		dragFree,
		watchDrag: (emblaApi) => emblaApi.canScrollPrev() || emblaApi.canScrollNext(),
		slidesToScroll: "auto",
		containScroll: "trimSnaps",
		align: "start",
		...(dragFreeAttr === undefined
			? {
					breakpoints: {
						[`(min-width: ${breakpoint}px)`]: {
							dragFree: false,
							slidesToScroll: "auto",
							align: "start",
						},
					},
				}
			: {}),
	}

	const embla = EmblaCarousel(viewport, options)
	let dots: HTMLButtonElement[] = []

	const updateButtons = () => {
		if (prevButton) prevButton.disabled = !embla.canScrollPrev()
		if (nextButton) nextButton.disabled = !embla.canScrollNext()
	}

	const updateDots = () => {
		const selected = embla.selectedScrollSnap()
		dots.forEach((dot, index) => {
			dot.className = carouselDotVariants({
				state: index === selected ? "active" : "inactive",
			})
			dot.setAttribute("aria-current", index === selected ? "true" : "false")
		})
	}

	const updateProgress = () => {
		if (scrollbar) scrollbar.value = String(embla.scrollProgress())
	}

	const updateVisibility = () => {
		const isScrollable = embla.canScrollNext() || embla.canScrollPrev()
		const display = isScrollable ? "" : "none"

		if (pagination) pagination.style.display = display
		if (dotsContainer) dotsContainer.style.display = display
		if (scrollbarContainer) scrollbarContainer.style.display = display
	}

	const buildDots = () => {
		if (!dotsContainer) return
		dotsContainer.replaceChildren()
		dots = embla.scrollSnapList().map((_, index) => {
			const dot = document.createElement("button")
			dot.type = "button"
			dot.className = carouselDotVariants({ state: "inactive" })
			dot.setAttribute("aria-label", `Go to slide ${index + 1}`)
			dot.addEventListener("click", () => embla.scrollTo(index))
			dotsContainer.appendChild(dot)
			return dot
		})
	}

	const onSelect = () => {
		updateButtons()
		updateDots()
		updateVisibility()
	}

	const onReInit = () => {
		buildDots()
		onSelect()
		updateProgress()
	}

	prevButton?.addEventListener("click", () => embla.scrollPrev())
	nextButton?.addEventListener("click", () => embla.scrollNext())
	if (scrollbar) {
		const rangeInput = scrollbar
		rangeInput.addEventListener("input", () => {
			const snaps = embla.scrollSnapList()
			if (snaps.length <= 1) return
			const targetIndex = Math.round(Number(rangeInput.value) * (snaps.length - 1))
			embla.scrollTo(targetIndex)
		})
	}

	embla.on("select", onSelect)
	embla.on("scroll", updateProgress)
	embla.on("reInit", onReInit)

	onReInit()
}

export const initAllCarousels = () => {
	document.querySelectorAll<HTMLElement>("[data-carousel]").forEach(initCarousel)
}
