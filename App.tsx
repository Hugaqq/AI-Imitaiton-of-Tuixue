
import React, { useState, useEffect } from 'react';
import { VisaType, Region } from './types';
import { MOCK_CONSULATES } from './constants';
import { ConsulateCard } from './components/ConsulateCard';
import { HistoryChart } from './components/HistoryChart';
import { AIChatPanel } from './components/AIChatPanel';

const App: React.FC = () => {
  const [activeVisa, setActiveVisa] = useState<VisaType>(VisaType.F1);
  const [activeRegion, setActiveRegion] = useState<Region | 'ALL'>('ALL');
  const [search, setSearch] = useState('');
  const [email, setEmail] = useState('');
  const [notified, setNotified] = useState(false);
  const [browserNotif, setBrowserNotif] = useState(false);

  const filteredConsulates = MOCK_CONSULATES.filter(c => {
    const matchesSearch = c.city.toLowerCase().includes(search.toLowerCase()) || c.country.toLowerCase().includes(search.toLowerCase());
    const matchesRegion = activeRegion === 'ALL' || c.region === activeRegion;
    return matchesSearch && matchesRegion;
  });

  const handleNotify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setNotified(true);
    setTimeout(() => setNotified(false), 3000);
  };

  const requestNotification = () => {
    if ("Notification" in window) {
      Notification.requestPermission().then(permission => {
        if (permission === "granted") {
          setBrowserNotif(true);
          new Notification("签证脉搏 - 开启成功", { body: "当您关注的领馆有名额放出时，我们将立即通知您。" });
        }
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* 顶部导航 */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
              <i className="fa-solid fa-bolt-lightning text-xl"></i>
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight">签证脉搏 <span className="text-indigo-600">VisaPulse</span></h1>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">美签预约实时监测</span>
                <span className="bg-indigo-50 text-indigo-600 text-[9px] px-1.5 py-0.5 rounded-full font-bold">V2.5 Stable</span>
              </div>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-4 text-sm font-bold text-slate-500">
              <a href="#" className="hover:text-indigo-600 transition-colors">捡漏排行</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">TCN 攻略</a>
              <a href="https://github.com/Trinkle23897/tuixue.online-visa" target="_blank" className="flex items-center gap-1 hover:text-indigo-600">
                <i className="fa-brands fa-github text-lg"></i>
                开源地址
              </a>
            </div>
            <button onClick={requestNotification} className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${browserNotif ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg'}`}>
              <i className={`fa-solid ${browserNotif ? 'fa-bell-check' : 'fa-bell'}`}></i>
              {browserNotif ? '浏览器提醒已开启' : '开启推送提醒'}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* 核心筛选与统计 */}
        <section className="mb-12">
          <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between">
            <div className="flex-1 w-full">
              <div className="flex items-center gap-3 mb-6 overflow-x-auto pb-2 scrollbar-hide">
                <button onClick={() => setActiveRegion('ALL')} className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all whitespace-nowrap ${activeRegion === 'ALL' ? 'bg-white text-indigo-600 shadow-md ring-1 ring-indigo-100' : 'text-slate-400 hover:text-slate-600'}`}>全部站点</button>
                {Object.values(Region).map(r => (
                  <button 
                    key={r}
                    onClick={() => setActiveRegion(r)}
                    className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all whitespace-nowrap ${activeRegion === r ? 'bg-white text-indigo-600 shadow-md ring-1 ring-indigo-100' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              
              <div className="flex flex-wrap gap-2">
                {Object.values(VisaType).map((type) => (
                  <button
                    key={type}
                    onClick={() => setActiveVisa(type)}
                    className={`px-4 py-2 rounded-xl text-xs font-black transition-all border-2 ${activeVisa === type ? 'border-indigo-600 bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'border-white bg-white text-slate-500 hover:border-slate-200'}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="w-full lg:w-96">
              <div className="relative group">
                <i className="fa-solid fa-search absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors"></i>
                <input 
                  type="text" 
                  placeholder="搜索全球 100+ 签证领馆..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-14 pr-6 py-4 bg-white border border-slate-200 rounded-3xl shadow-sm focus:ring-4 focus:ring-indigo-50 outline-none transition-all font-bold text-slate-800"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 关键摘要 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-indigo-600 rounded-3xl p-6 text-white shadow-xl shadow-indigo-100 flex items-center gap-5">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-2xl">
              <i className="fa-solid fa-fire"></i>
            </div>
            <div>
              <p className="text-xs font-bold text-white/70 uppercase">最快“水过”推荐</p>
              <h4 className="text-xl font-black">新加坡 / 曼谷</h4>
            </div>
          </div>
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-center gap-5">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center text-2xl">
              <i className="fa-solid fa-calendar-check"></i>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">当前内地最优</p>
              <h4 className="text-xl font-black text-slate-800">广州 (42天)</h4>
            </div>
          </div>
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-center gap-5">
            <div className="w-14 h-14 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center text-2xl">
              <i className="fa-solid fa-hourglass-half"></i>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">北美地狱模式</p>
              <h4 className="text-xl font-black text-slate-800">加拿大全境 (300天+)</h4>
            </div>
          </div>
        </div>

        {/* 领馆列表 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {filteredConsulates.map((consulate, index) => (
            <ConsulateCard key={index} data={consulate} />
          ))}
          {filteredConsulates.length === 0 && (
            <div className="col-span-full py-24 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fa-solid fa-map-location-dot text-3xl text-slate-300"></i>
              </div>
              <h3 className="text-xl font-black text-slate-800 mb-2">未找到该地点的预约数据</h3>
              <p className="text-slate-400">试试搜索“曼谷”或切换区域</p>
            </div>
          )}
        </div>

        {/* 底部功能区：图表与邮件通知 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          <div className="lg:col-span-2">
            <HistoryChart />
          </div>
          <div className="flex flex-col gap-8">
            <div className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-50 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-indigo-600 text-white rounded-xl flex items-center justify-center mb-6">
                  <i className="fa-solid fa-envelope-open-text text-xl"></i>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">邮件捡漏提醒</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  针对 <b>{activeVisa}</b> 签证，我们将全天候监听官方接口。一旦有名额放出，0.5秒内为您发送邮件通知。
                </p>
                <form onSubmit={handleNotify} className="space-y-4">
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="输入常用邮箱..."
                    className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-slate-800"
                  />
                  <button 
                    type="submit"
                    className={`w-full py-4 rounded-2xl font-black shadow-lg transition-all flex items-center justify-center gap-2 ${notified ? 'bg-emerald-500 text-white' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
                  >
                    {notified ? <><i className="fa-solid fa-check"></i> 订阅成功</> : '开启免费订阅'}
                  </button>
                </form>
              </div>
            </div>
            
            <div className="bg-[#1E293B] rounded-[2rem] p-8 text-white shadow-2xl relative overflow-hidden">
              <i className="fa-solid fa-users-viewfinder absolute -bottom-4 -right-4 text-8xl text-white/5"></i>
              <h3 className="text-xl font-black mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-rose-500 rounded-full animate-ping"></span>
                社区实时报签
              </h3>
              <div className="space-y-4">
                {[
                  { user: "Li***7", city: "北京", status: "秒过", time: "10分钟前" },
                  { user: "Wa***o", city: "香港", status: "Check", time: "25分钟前" },
                  { user: "Ti***m", city: "新加坡", status: "水过", time: "1小时前" }
                ].map((post, i) => (
                  <div key={i} className="flex justify-between items-center text-sm bg-white/5 p-3 rounded-xl">
                    <span className="font-bold">{post.user} @ {post.city}</span>
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${post.status === '秒过' || post.status === '水过' ? 'bg-emerald-500' : 'bg-amber-500'}`}>{post.status}</span>
                      <span className="text-white/40 text-[10px]">{post.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 py-3 border border-white/20 rounded-xl text-xs font-bold hover:bg-white/10 transition-colors">
                查看更多社区反馈
              </button>
            </div>
          </div>
        </div>

        {/* 页脚 */}
        <footer className="pt-10 border-t border-slate-200 text-center pb-12">
          <div className="flex justify-center gap-10 mb-6">
             <div className="text-left">
                <p className="text-xs font-black text-slate-400 uppercase mb-3">支持区域</p>
                <div className="flex flex-col gap-2 text-sm text-slate-500 font-bold">
                  <span>中国内地 (CGI)</span>
                  <span>亚洲邻区 (AIS/CGI)</span>
                  <span>北美/墨西哥 (AIS)</span>
                </div>
             </div>
             <div className="text-left">
                <p className="text-xs font-black text-slate-400 uppercase mb-3">开发者资源</p>
                <div className="flex flex-col gap-2 text-sm text-slate-500 font-bold">
                  <a href="#" className="hover:text-indigo-600">爬虫接口</a>
                  <a href="#" className="hover:text-indigo-600">加入众包</a>
                  <a href="#" className="hover:text-indigo-600">Tuixue.online</a>
                </div>
             </div>
          </div>
          <p className="text-slate-400 text-xs font-medium">&copy; 2024 VisaPulse Project. 数据仅供参考，请以官方预约系统为准。</p>
        </footer>
      </main>

      <AIChatPanel />
    </div>
  );
};

export default App;
