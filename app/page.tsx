'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  
  const mediaTypes = [
    { name: '체험단', color: 'from-rose-500 to-pink-600' },
    { name: '브랜드 블로그', color: 'from-emerald-500 to-teal-600' },
    { name: '인스타그램 콘텐츠/릴스', color: 'from-purple-500 to-violet-600' },
    { name: '파워링크', color: 'from-blue-500 to-cyan-600' },
    { name: '네이버 플레이스', color: 'from-green-500 to-lime-600' },
    { name: '유튜브 롱폼/숏폼', color: 'from-red-500 to-orange-600' },
    { name: '홈페이지', color: 'from-indigo-500 to-blue-600' },
    { name: '랜딩페이지', color: 'from-yellow-500 to-amber-600' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMediaIndex((prev) => (prev + 1) % mediaTypes.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-gray-50 animate-gradient"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
          <div className="absolute top-40 right-20 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-20 left-40 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{animationDelay: '4s'}}></div>
        </div>
        
        <div className="relative container mx-auto px-6 py-20">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12 animate-fadeInUp">
              <h1 className="text-7xl md:text-8xl font-black text-gray-900 leading-[0.9] tracking-tighter mb-6 drop-shadow-2xl">
                위즈더플래닝
              </h1>
              <div className="h-2 w-32 bg-gradient-to-r from-red-500 to-orange-500 mb-8 rounded-full animate-gradient"></div>
            </div>
            
            <div className="space-y-8 mb-12 animate-fadeInUp" style={{animationDelay: '0.2s'}}>
              <h2 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 animate-gradient leading-tight">
                효과 나오는<br />
                진짜 마케팅
              </h2>
              
              <p className="text-2xl md:text-3xl font-bold text-gray-700 animate-fadeInUp" style={{animationDelay: '0.4s'}}>
                언제까지 마케팅 업체에 당하실껀가요?
              </p>
              
              <p className="text-xl md:text-2xl text-gray-600 font-medium animate-fadeInUp" style={{animationDelay: '0.6s'}}>
                회의부터 실행, 결과보고까지 함께 합니다.
              </p>
            </div>

            {/* Media Types Carousel */}
            <div className="relative h-32 md:h-40 mb-16 overflow-hidden">
              <div className="flex items-center">
                <div className="flex items-center gap-6 animate-scroll">
                  {/* First set of media types */}
                  {mediaTypes.map((media, index) => (
                    <div
                      key={`first-${index}`}
                      className={`px-8 py-4 rounded-2xl bg-gradient-to-r ${media.color} text-white font-bold text-lg md:text-xl whitespace-nowrap flex-shrink-0`}
                    >
                      {media.name}
                    </div>
                  ))}
                  {/* Duplicate set for seamless loop */}
                  {mediaTypes.map((media, index) => (
                    <div
                      key={`second-${index}`}
                      className={`px-8 py-4 rounded-2xl bg-gradient-to-r ${media.color} text-white font-bold text-lg md:text-xl whitespace-nowrap flex-shrink-0`}
                    >
                      {media.name}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 animate-fadeInUp" style={{animationDelay: '0.8s'}}>
              <button className="px-10 py-5 bg-gradient-to-r from-gray-900 to-gray-700 text-white font-bold text-xl rounded-2xl hover:shadow-2xl transform hover:-translate-y-2 hover:scale-105 transition-all duration-300 shadow-xl animate-pulse">
                지금 바로 시작하기
              </button>
              <button className="px-10 py-5 bg-white border-2 border-gray-900 text-gray-900 font-bold text-xl rounded-2xl hover:bg-gray-900 hover:text-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 shadow-lg">
                무료 상담 신청
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Monthly Meeting Section */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-transparent to-cyan-50/30"></div>
        <div className="container mx-auto px-6 relative">
          <div className="max-w-5xl mx-auto">
            <div className="mb-16">
              <h2 className="text-6xl md:text-7xl font-black text-gray-900 mb-6 drop-shadow-xl">
                월간 미팅
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full shadow-lg animate-gradient"></div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <p className="text-2xl md:text-3xl font-bold text-gray-800 leading-snug">
                  상권과 입지가 다른<br />
                  모든 매장의 마케팅이<br />
                  어떻게 같을 수가 있나요?
                </p>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  마케팅 시작 전과 마케팅 캠페인이 완료되면 담당자가 매장으로 찾아가 
                  새로 시작될 마케팅에 대한 기획 회의를 대표님과 함께 합니다.
                </p>
              </div>
              
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-500"></div>
                <div className="relative bg-gradient-to-br from-gray-900 to-gray-700 rounded-3xl p-12 text-white shadow-2xl transform group-hover:scale-[1.02] transition-transform duration-300">
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-2 h-2 bg-white rounded-full mt-2"></div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">사전 분석</h4>
                        <p className="text-gray-300">매장 특성과 상권 분석</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="w-2 h-2 bg-white rounded-full mt-2"></div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">전략 수립</h4>
                        <p className="text-gray-300">맞춤형 마케팅 계획 설계</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="w-2 h-2 bg-white rounded-full mt-2"></div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">결과 리뷰</h4>
                        <p className="text-gray-300">성과 분석 및 개선 방향 논의</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Media Selection Section */}
      <section className="py-32 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-purple-50/30 via-transparent to-pink-50/30"></div>
        <div className="container mx-auto px-6 relative">
          <div className="max-w-5xl mx-auto">
            <div className="mb-16">
              <h2 className="text-6xl md:text-7xl font-black text-gray-900 mb-6 drop-shadow-xl">
                매체 선정
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-lg animate-gradient"></div>
            </div>
            
            <p className="text-2xl md:text-3xl font-bold text-gray-800 mb-12 leading-snug">
              상권과 입지, 업종에 따라<br />
              모든 마케팅이 달라집니다.
            </p>
            
            <p className="text-xl text-gray-600 mb-16 leading-relaxed">
              대한민국에서 많이 사용되고 있는 다양한 매체들을 활용하여 성과를 냅니다.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {mediaTypes.map((media, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-2xl bg-white border-2 border-gray-100 hover:border-gray-300 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${media.color} opacity-0 group-hover:opacity-10 transition-all duration-500`}></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative p-6 text-center">
                    <p className="font-bold text-gray-800 group-hover:text-gray-900 transition-colors group-hover:scale-110 transform duration-300">
                      {media.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure Section */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-bl from-green-50/30 via-transparent to-emerald-50/30"></div>
        <div className="container mx-auto px-6 relative">
          <div className="max-w-5xl mx-auto">
            <div className="mb-16">
              <h2 className="text-6xl md:text-7xl font-black text-gray-900 mb-6 drop-shadow-xl">
                위즈더플래닝의<br />
                인프라
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full shadow-lg animate-gradient"></div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-10 border-2 border-gray-100 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
                <h3 className="text-3xl font-black text-gray-900 mb-6">수십만 명의 네트워크</h3>
                <p className="text-xl text-gray-700 leading-relaxed">
                  블로그, 릴스, 체험단까지<br />
                  강력한 인플루언서 네트워크 보유
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-10 border-2 border-gray-100 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
                <h3 className="text-3xl font-black text-gray-900 mb-6">전문 촬영팀</h3>
                <p className="text-xl text-gray-700 leading-relaxed">
                  드라마와 유명 채널의<br />
                  콘텐츠 촬영 감독으로 구성
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-10 border-2 border-gray-100 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
                <h3 className="text-3xl font-black text-gray-900 mb-6">베테랑 마케터</h3>
                <p className="text-xl text-gray-700 leading-relaxed">
                  10년 이상 경력의<br />
                  퍼포먼스 마케팅 매니저들
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-10 border-2 border-gray-100 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
                <h3 className="text-3xl font-black text-gray-900 mb-6">대기업 협업</h3>
                <p className="text-xl text-gray-700 leading-relaxed">
                  KT, 카카오모빌리티, 아파트너<br />
                  유명 기업들과 협업 매체
                </p>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-gray-900 to-gray-700 rounded-3xl p-10 text-center shadow-2xl animate-gradient hover:scale-[1.02] transition-transform duration-300">
              <p className="text-2xl md:text-3xl font-bold text-white drop-shadow-lg">
                모든 수단과 방법을 동원하여 성과를 냅니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Marketing Report Section */}
      <section className="py-32 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tl from-orange-50/30 via-transparent to-red-50/30"></div>
        <div className="container mx-auto px-6 relative">
          <div className="max-w-5xl mx-auto">
            <div className="mb-16">
              <h2 className="text-6xl md:text-7xl font-black text-gray-900 mb-6 drop-shadow-xl">
                마케팅 보고서
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-orange-500 to-red-500 rounded-full shadow-lg animate-gradient"></div>
            </div>
            
            <p className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
              마케팅은 성과를 찾아가는 과정입니다.
            </p>
            
            <div className="space-y-8">
              <div className="bg-white rounded-3xl p-8 border-l-8 border-orange-500 shadow-2xl hover:shadow-3xl hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-orange-600 transition-colors">노출 전략</h3>
                <p className="text-lg text-gray-700">
                  노출이 되지 않으면 존재하지 않는것과 같죠.
                </p>
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl pointer-events-none"></div>
              </div>
              
              <div className="bg-white rounded-3xl p-8 border-l-8 border-red-500 shadow-2xl hover:shadow-3xl hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-red-600 transition-colors">콘텐츠 경쟁력</h3>
                <p className="text-lg text-gray-700">
                  노출이 되기 시작했다면 이제는 콘텐츠 싸움입니다.
                </p>
                <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl pointer-events-none"></div>
              </div>
              
              <div className="bg-white rounded-3xl p-8 border-l-8 border-purple-500 shadow-2xl hover:shadow-3xl hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors">사업 구조 최적화</h3>
                <p className="text-lg text-gray-700">
                  우리 매장에 유입이 많음에도 매출이 저조하다면 사업 구조를 재편해야 할것입니다.
                </p>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl pointer-events-none"></div>
              </div>
            </div>
            
            <div className="mt-12 p-10 bg-gradient-to-br from-gray-900 to-gray-700 rounded-3xl text-white shadow-2xl animate-gradient hover:scale-[1.02] transition-transform duration-300">
              <p className="text-xl md:text-2xl leading-relaxed drop-shadow-lg">
                노출을 통해 고객들을 찾아가고 콘텐츠를 통해 우리 사업장을 어필합니다.<br />
                만족도를 통해 단골을 만들어가는 모든 과정을 함께 하겠습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & CTA Section */}
      <section className="py-32 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-yellow-400/20 via-transparent to-orange-400/20"></div>
        </div>
        <div className="container mx-auto px-6 relative">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-5xl md:text-7xl font-black text-white mb-8 drop-shadow-2xl animate-fadeInUp">
              자영업자를 위한<br />
              위즈더플래닝
            </h2>
            
            <div className="mb-12">
              <p className="text-3xl md:text-4xl font-bold text-yellow-400 mb-6">
                비용 겁내지 마세요.
              </p>
              <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
                마케팅에 투자했다면 투자한 마케팅 비용은<br />
                회수가 되어야 진짜 마케팅입니다.
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-3xl p-12 mb-12 shadow-2xl hover:shadow-3xl transform hover:scale-[1.02] transition-all duration-300 animate-fadeInUp" style={{animationDelay: '0.4s'}}>
              <p className="text-2xl md:text-3xl font-black text-gray-900 mb-6 drop-shadow">
                모든 자영업자들이 이용할 수 있는<br />
                정말 합리적인 비용으로 접근합니다.
              </p>
              <p className="text-xl font-bold text-gray-800 animate-pulse">
                당장 문의 주세요 바로 시작해야 합니다.
              </p>
            </div>
            
            <div className="bg-white rounded-3xl p-10 shadow-2xl animate-fadeInUp" style={{animationDelay: '0.6s'}}>
              <p className="text-2xl font-bold text-gray-900 mb-8">
                영업사원이 아닌 전문 마케터가<br />
                직접 매장으로 찾아뵙겠습니다.
              </p>
              <button className="px-12 py-6 bg-gradient-to-r from-gray-900 to-gray-700 text-white font-bold text-2xl rounded-2xl hover:shadow-3xl transform hover:-translate-y-2 hover:scale-105 transition-all duration-300 shadow-xl animate-pulse">
                지금 무료 상담 신청하기
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-black text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start mb-12">
              <div className="mb-8 md:mb-0">
                <h3 className="text-4xl font-black mb-4">위즈더플래닝</h3>
                <p className="text-gray-400 text-lg">효과 나오는 진짜 마케팅</p>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-lg mb-4">서비스</h4>
                  <div className="space-y-2">
                    <p className="text-gray-400">월간 미팅</p>
                    <p className="text-gray-400">매체 선정</p>
                    <p className="text-gray-400">마케팅 보고서</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-4">문의</h4>
                  <div className="space-y-2">
                    <p className="text-gray-400">무료 상담</p>
                    <p className="text-gray-400">견적 문의</p>
                    <p className="text-gray-400">제휴 문의</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="pt-8 border-t border-gray-800 text-center text-gray-400">
              <p>&copy; 2024 위즈더플래닝. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}