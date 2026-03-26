import React from "react";
import decoration from "../assets/headUnderline.png";

const DoDontSection = () => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <div className="flex flex-col items-center mb-4">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-medium text-gray-800">
            Do's / Don'ts
          </h2>
          <img src={decoration} alt="underline" className="w-24 md:w-32 mt-1" />
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* DO's */}
          <div className="bg-[#FBF1F1] p-8 rounded-lg shadow-sm text-center">
            <h3 className="text-2xl font-serif text-gray-800 text-center mb-6">
              Do’s
            </h3>

            <ol className="space-y-4 text-gray-700 font-serif text-sm md:text-base">
              <li>1. Close hooks properly after wearing.</li>
              <li>2. Check if stones are tight sometimes.</li>
              <li>3. Keep jewellery away from sunlight.</li>
              <li>4. Carry it safely while travelling.</li>
              <li>5. Remove before doing heavy work.</li>
            </ol>
          </div>

          {/* DON'Ts */}
          <div className="bg-[#FBF1F1] p-8 rounded-lg shadow-sm text-center">
            <h3 className="text-2xl font-serif text-gray-800 text-center mb-6">
              Don’ts
            </h3>

            <ol className="space-y-4 text-gray-700 font-serif text-sm md:text-base">
              <li>1. Don’t wear while sleeping.</li>
              <li>2. Don’t twist or pull chains.</li>
              <li>3. Don’t keep in the bathroom.</li>
              <li>4. Don’t clean with strong chemicals.</li>
              <li>5. Don’t ignore small damage.</li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoDontSection;
