"use client";

import { useEffect, useState } from "react";

function Counter({ end }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;

    const step = Math.ceil(end / 60);

    const timer = setInterval(() => {
      current += step;

      if (current >= end) {
        current = end;
        clearInterval(timer);
      }

      setCount(current);
    }, 20);

    return () => clearInterval(timer);
  }, [end]);

  return count;
}

export default function Stats() {
  return (
    <section className="bg-[#061A33] py-20">
      <div className="container-custom">
        <div className="grid gap-10 text-center md:grid-cols-4">
          <div>
            <h3 className="font-premium text-6xl text-[#D6A85F]">
              <Counter end={15} />+
            </h3>
            <p className="mt-3 text-white/70">
              Yıllık Deneyim
            </p>
          </div>

          <div>
            <h3 className="font-premium text-6xl text-[#D6A85F]">
              <Counter end={5000} />+
            </h3>
            <p className="mt-3 text-white/70">
              Başarılı Taşıma
            </p>
          </div>

          <div>
            <h3 className="font-premium text-6xl text-[#D6A85F]">
              <Counter end={100} />%
            </h3>
            <p className="mt-3 text-white/70">
              Müşteri Memnuniyeti
            </p>
          </div>

          <div>
            <h3 className="font-premium text-6xl text-[#D6A85F]">
              <Counter end={81} />
            </h3>
            <p className="mt-3 text-white/70">
              İl Hizmeti
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}