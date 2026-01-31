import { type ForwardedRef, RefObject } from "react";
import type { IReactVegaHandler } from "../vis/react-vega";
import type { IVegaChartRef } from "../interfaces";
export declare const useVegaExportApi: (name: string | undefined, viewsRef: RefObject<IVegaChartRef[]>, ref: ForwardedRef<IReactVegaHandler>, renderTaskRefs: RefObject<Promise<unknown>[]>, containerRef: RefObject<HTMLDivElement | null>) => void;
