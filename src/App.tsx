/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  Home, 
  Layers, 
  Ruler, 
  Package, 
  CheckCircle2, 
  Info,
  ChevronRight,
  Printer,
  Share2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FOUNDATION_TYPES, 
  ROOF_TYPES, 
  REGIONS,
  CONSTRUCTION_PRICES,
  HOUSE_TYPES 
} from './constants';
import { CalculationResult } from './types';

export default function App() {
  // Input states
  const [width, setWidth] = useState<number>(5);
  const [length, setLength] = useState<number>(12);
  const [floors, setFloors] = useState<number>(2);
  const [balconyArea, setBalconyArea] = useState<number>(0);
  const [foundationId, setFoundationId] = useState<string>(FOUNDATION_TYPES[0].id);
  const [roofId, setRoofId] = useState<string>(ROOF_TYPES[0].id);
  const [regionId, setRegionId] = useState<string>(REGIONS[0].id);
  const [houseTypeId, setHouseTypeId] = useState<string>(HOUSE_TYPES[1].id);

  // Calculation logic
  const result = useMemo((): CalculationResult => {
    const floorArea = width * length;
    const foundation = FOUNDATION_TYPES.find(f => f.id === foundationId)!;
    const roof = ROOF_TYPES.find(r => r.id === roofId)!;
    
    // Unit price depends on Region and Roof Type
    const unitPrice = CONSTRUCTION_PRICES[regionId][roofId] || 5000000;

    const foundationArea = floorArea * foundation.percentage;
    const floorsArea = floorArea * floors;
    const roofArea = floorArea * roof.percentage;
    const totalBalconyArea = balconyArea * 0.7; 

    const totalArea = foundationArea + floorsArea + roofArea + totalBalconyArea;
    const totalCost = totalArea * unitPrice;

    return {
      floorArea,
      foundationArea,
      floorsArea,
      roofArea,
      balconyArea: totalBalconyArea,
      totalArea,
      unitPrice,
      totalCost
    };
  }, [width, length, floors, balconyArea, foundationId, roofId, regionId]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('vi-VN').format(value);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="https://placehold.co/100x100/facc15/78350f?text=M" 
              alt="Logo" 
              className="w-10 h-10 rounded-xl shadow-sm object-cover"
              referrerPolicy="no-referrer"
            />
            <h1 className="font-bold text-xl tracking-tight text-slate-800">App Dự Toán Trần Phúc</h1>
          </div>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <Printer className="w-5 h-5 text-slate-500" />
            </button>
            <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <Share2 className="w-5 h-5 text-slate-500" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Input Section */}
          <div className="lg:col-span-7 space-y-6">
            <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                <h2 className="font-semibold flex items-center gap-2 text-slate-700">
                  <Ruler className="w-4 h-4" /> Thông số cơ bản
                </h2>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Chiều rộng (m)</label>
                  <input 
                    type="number" 
                    value={width} 
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Chiều dài (m)</label>
                  <input 
                    type="number" 
                    value={length} 
                    onChange={(e) => setLength(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Số tầng (bao gồm trệt)</label>
                  <input 
                    type="number" 
                    value={floors} 
                    onChange={(e) => setFloors(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Diện tích ban công/sân thượng (m2)</label>
                  <input 
                    type="number" 
                    value={balconyArea} 
                    onChange={(e) => setBalconyArea(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  />
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                <h2 className="font-semibold flex items-center gap-2 text-slate-700">
                  <Layers className="w-4 h-4" /> Kết cấu & Loại nhà
                </h2>
              </div>
              <div className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-3 text-center md:text-left">Loại móng</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {FOUNDATION_TYPES.map(type => (
                      <button
                        key={type.id}
                        onClick={() => setFoundationId(type.id)}
                        className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                          foundationId === type.id 
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-sm' 
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        {type.name} ({type.percentage * 100}%)
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-3 text-center md:text-left">Loại mái</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {ROOF_TYPES.map(type => (
                      <button
                        key={type.id}
                        onClick={() => setRoofId(type.id)}
                        className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                          roofId === type.id 
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-sm' 
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        {type.name} ({type.percentage * 100}%)
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                <h2 className="font-semibold flex items-center gap-2 text-slate-700">
                  <Package className="w-4 h-4" /> Chọn Vùng Miền
                </h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {REGIONS.map(region => (
                    <button
                      key={region.id}
                      onClick={() => setRegionId(region.id)}
                      className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between group ${
                        regionId === region.id 
                        ? 'bg-emerald-50 border-emerald-500 shadow-sm' 
                        : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          regionId === region.id ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'
                        }`}>
                          <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <div>
                          <p className={`font-bold ${regionId === region.id ? 'text-emerald-900' : 'text-slate-700'}`}>
                            {region.name}
                          </p>
                          <p className="text-xs text-slate-500">Đơn giá theo khu vực</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="text-xs text-slate-500 leading-relaxed">
                    <span className="font-bold text-emerald-600">Lưu ý:</span> Đơn giá xây dựng sẽ tự động thay đổi dựa trên <span className="font-semibold">Vùng Miền</span> và <span className="font-semibold">Loại Mái</span> bạn đã chọn ở trên.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 space-y-6">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-900 rounded-3xl p-8 text-white shadow-xl shadow-emerald-900/20 overflow-hidden relative"
              >
                {/* Decorative background elements */}
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-emerald-800 rounded-full blur-3xl opacity-50"></div>
                <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-emerald-700 rounded-full blur-3xl opacity-30"></div>

                <div className="relative z-10">
                  <p className="text-emerald-300 text-sm font-medium uppercase tracking-widest mb-2">Tổng chi phí dự kiến</p>
                  <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                    {formatCurrency(result.totalCost)}
                  </h3>
                  
                  <div className="h-px bg-emerald-800 w-full mb-6"></div>
                  
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-emerald-400 text-[10px] uppercase font-bold tracking-wider mb-1">Tổng diện tích</p>
                      <p className="text-2xl font-semibold">{formatNumber(result.totalArea)} <span className="text-sm font-normal text-emerald-300">m2</span></p>
                    </div>
                    <div>
                      <p className="text-emerald-400 text-[10px] uppercase font-bold tracking-wider mb-1">Đơn giá gói</p>
                      <p className="text-2xl font-semibold">{formatNumber(result.unitPrice / 1000000)} <span className="text-sm font-normal text-emerald-300">Tr/m2</span></p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <Info className="w-4 h-4 text-emerald-600" /> Chi tiết diện tích (m2)
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                    <span className="text-sm text-slate-600">Diện tích sàn (1 tầng)</span>
                    <span className="font-bold text-slate-800">{formatNumber(result.floorArea)} m2</span>
                  </div>
                  
                  <div className="space-y-2 px-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Móng ({FOUNDATION_TYPES.find(f => f.id === foundationId)?.name})</span>
                      <span className="font-medium text-slate-700">+{formatNumber(result.foundationArea)} m2</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Các tầng ({floors} tầng)</span>
                      <span className="font-medium text-slate-700">+{formatNumber(result.floorsArea)} m2</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Mái ({ROOF_TYPES.find(r => r.id === roofId)?.name})</span>
                      <span className="font-medium text-slate-700">+{formatNumber(result.roofArea)} m2</span>
                    </div>
                    {result.balconyArea > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Ban công/Sân thượng (70%)</span>
                        <span className="font-medium text-slate-700">+{formatNumber(result.balconyArea)} m2</span>
                      </div>
                    )}
                  </div>

                  <div className="h-px bg-slate-100"></div>
                  
                  <div className="flex justify-between items-center pt-2">
                    <span className="font-bold text-slate-800">Tổng diện tích xây dựng</span>
                    <span className="text-xl font-black text-emerald-600">{formatNumber(result.totalArea)} m2</span>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5">
                <div className="flex gap-3">
                  <Info className="w-5 h-5 text-amber-500 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-amber-900 mb-1">Lưu ý quan trọng</p>
                    <p className="text-xs text-amber-800 leading-relaxed">
                      Đây là bảng tính dự toán sơ bộ dựa trên diện tích m2. Chi phí thực tế có thể thay đổi tùy thuộc vào địa chất móng, bản vẽ thiết kế chi tiết và biến động giá vật tư tại thời điểm thi công.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer info */}
      <footer className="max-w-5xl mx-auto px-4 mt-12 text-center">
        <p className="text-slate-400 text-xs">© 2026 App Dự Toán Trần Phúc • Thiết kế bởi Chuyên Gia Xây Dựng</p>
      </footer>
    </div>
  );
}
