"use client";

import { useEffect, useRef } from "react";
import { formatCurrency } from "@/lib/currency";

/** Valor em reais que conta do anterior até o novo em 200 ms (direto, sem animação, com movimento reduzido). */
export function CountCurrency({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);

  useEffect(() => {
    // escreve no mesmo nó de texto que o React controla, para ele seguir atualizando o valor final
    const text = ref.current?.firstChild;
    const from = shown.current;
    if (
      !text ||
      from === value ||
      typeof matchMedia !== "function" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      shown.current = value;
      return;
    }
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.min((now - start) / 200, 1);
      shown.current = from + (value - from) * t;
      text.nodeValue = formatCurrency(shown.current);
      if (t < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <span ref={ref}>{formatCurrency(value)}</span>;
}
