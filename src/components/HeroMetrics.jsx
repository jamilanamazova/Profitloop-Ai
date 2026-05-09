function HeroMetrics() {
  return (
    <div className="grid grid-cols-4 gap-6 mt-8">

      {/* Card 1 */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <h2 className="text-gray-500 text-sm">
          Recovered Profit
        </h2>

        <p className="text-3xl font-bold mt-3 text-green-500">
          ₼214K
        </p>
      </div>

      {/* Card 2 */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <h2 className="text-gray-500 text-sm">
          Waste Prevented
        </h2>

        <p className="text-3xl font-bold mt-3 text-green-500">
          18.4 Tons
        </p>
      </div>

      {/* Card 3 */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <h2 className="text-gray-500 text-sm">
          Risk Products
        </h2>

        <p className="text-3xl font-bold mt-3 text-red-500">
          128
        </p>
      </div>

      {/* Card 4 */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <h2 className="text-gray-500 text-sm">
          AI Actions
        </h2>

        <p className="text-3xl font-bold mt-3 text-cyan-500">
          47
        </p>
      </div>

    </div>
  );
}

export default HeroMetrics;