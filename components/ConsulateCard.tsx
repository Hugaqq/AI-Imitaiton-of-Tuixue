
import React from 'react';
import { ConsulateData } from '../types';

interface ConsulateCardProps {
  data: ConsulateData;
}

export const ConsulateCard: React.FC<ConsulateCardProps> = ({ data }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'low': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'medium': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'high': return 'bg-rose-50 text-rose-700 border-rose-100';
      default: return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'low': return '空位充裕';
      case 'medium': return '位满预警';
      case 'high': return '暂无名额';
      default: return '未知';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col justify-between group overflow-hidden relative">
      {data.isTCNFriendly && (
        <div className="absolute top-0 right-0 bg-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-sm">
          TCN 友好
        </div>
      )}
      
      <div>
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-black text-slate-900">{data.city}</h3>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{data.country}</p>
          </div>
          <span className={`px-3 py-1 rounded-lg text-xs font-black border ${getStatusColor(data.status)}`}>
            {getStatusText(data.status)}
          </span>
        </div>
        
        <div className="space-y-4">
          <div>
            <p className="text-xs text-slate-400 font-bold mb-1">最早预约 (Earliest)</p>
            <p className={`text-2xl font-black ${data.waitTimeDays > 300 ? 'text-rose-500' : 'text-slate-900'}`}>
              {data.earliestDate}
            </p>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-bold mb-1">等待周期</p>
              <p className="text-lg font-bold text-slate-800">
                {data.waitTimeDays === 999 ? '未知' : `${data.waitTimeDays} 天`}
              </p>
            </div>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${data.trend === 'down' ? 'bg-emerald-50 text-emerald-600' : data.trend === 'up' ? 'bg-rose-50 text-rose-600' : 'bg-slate-50 text-slate-400'}`}>
              {data.trend === 'down' ? <i className="fa-solid fa-arrow-down-long"></i> : data.trend === 'up' ? <i className="fa-solid fa-arrow-up-long"></i> : <i className="fa-solid fa-minus"></i>}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between text-[10px] text-slate-400 font-bold">
        <span>数据源: CGI/AIS 自动爬取</span>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></div>
          <span>{data.lastUpdated}</span>
        </div>
      </div>
    </div>
  );
};
