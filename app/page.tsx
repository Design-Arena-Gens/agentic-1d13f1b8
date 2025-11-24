'use client';

import { useState } from 'react';

export default function Home() {
  const [isAfter, setIsAfter] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Transformation Fenêtres Aluminium
          </h1>
          <p className="mt-2 text-gray-600">
            Découvrez l'impact d'un investissement de qualité
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Toggle Button */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-lg shadow-md bg-white p-1">
            <button
              onClick={() => setIsAfter(false)}
              className={`px-8 py-3 rounded-md font-semibold transition-all duration-300 ${
                !isAfter
                  ? 'bg-aluminum-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Avant
            </button>
            <button
              onClick={() => setIsAfter(true)}
              className={`px-8 py-3 rounded-md font-semibold transition-all duration-300 ${
                isAfter
                  ? 'bg-aluminum-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Après
            </button>
          </div>
        </div>

        {/* Comparison Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Before Card */}
          <div
            className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-500 transform ${
              !isAfter ? 'scale-105 ring-4 ring-red-400' : 'scale-100 opacity-60'
            }`}
          >
            <div className="bg-gradient-to-r from-red-500 to-red-600 px-6 py-4">
              <h2 className="text-2xl font-bold text-white flex items-center">
                <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                AVANT
              </h2>
              <p className="text-red-100 mt-1">Vieille fenêtre</p>
            </div>

            <div className="p-6 space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">Facture électricité</h3>
                  <p className="text-3xl font-bold text-red-600 mt-1">15 000 DZD/mois</p>
                  <p className="text-sm text-gray-600 mt-1">Coûts énergétiques élevés</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15.536a5 5 0 001.414 1.414m2.828-9.9a9 9 0 012.828 2.828" />
                  </svg>
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">Bruit extérieur</h3>
                  <p className="text-3xl font-bold text-red-600 mt-1">70% gênant</p>
                  <p className="text-sm text-gray-600 mt-1">Pollution sonore constante</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                  </svg>
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">Poussière</h3>
                  <p className="text-3xl font-bold text-red-600 mt-1">Quotidienne</p>
                  <p className="text-sm text-gray-600 mt-1">Nettoyage constant requis</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 12h.01M12 12h.01M12 12h.01M12 12h.01" />
                  </svg>
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">Ambiance</h3>
                  <p className="text-3xl font-bold text-red-600 mt-1">Terne</p>
                  <p className="text-sm text-gray-600 mt-1">Lumière naturelle limitée</p>
                </div>
              </div>
            </div>
          </div>

          {/* After Card */}
          <div
            className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-500 transform ${
              isAfter ? 'scale-105 ring-4 ring-green-400' : 'scale-100 opacity-60'
            }`}
          >
            <div className="bg-gradient-to-r from-green-500 to-green-600 px-6 py-4">
              <h2 className="text-2xl font-bold text-white flex items-center">
                <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                APRÈS
              </h2>
              <p className="text-green-100 mt-1">Fenêtre aluminium moderne</p>
            </div>

            <div className="p-6 space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">Économies d'énergie</h3>
                  <p className="text-3xl font-bold text-green-600 mt-1">40% d'économie</p>
                  <p className="text-sm text-gray-600 mt-1">9 000 DZD/mois au lieu de 15 000</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z" />
                  </svg>
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">Isolation acoustique</h3>
                  <p className="text-3xl font-bold text-green-600 mt-1">90%</p>
                  <p className="text-sm text-gray-600 mt-1">Tranquillité totale garantie</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">Protection poussière</h3>
                  <p className="text-3xl font-bold text-green-600 mt-1">100%</p>
                  <p className="text-sm text-gray-600 mt-1">Étanchéité totale</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">Ambiance</h3>
                  <p className="text-3xl font-bold text-green-600 mt-1">Lumineuse</p>
                  <p className="text-sm text-gray-600 mt-1">Intérieur moderne et propre</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Infographic Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Comparaison en chiffres
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Savings */}
            <div className="text-center">
              <div className="w-24 h-24 mx-auto bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">40%</div>
              <div className="text-gray-600 font-medium">Économies d'énergie</div>
              <div className="text-sm text-gray-500 mt-1">6 000 DZD économisés/mois</div>
            </div>

            {/* Noise */}
            <div className="text-center">
              <div className="w-24 h-24 mx-auto bg-gradient-to-br from-aluminum-400 to-aluminum-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                </svg>
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">90%</div>
              <div className="text-gray-600 font-medium">Isolation acoustique</div>
              <div className="text-sm text-gray-500 mt-1">Réduction du bruit extérieur</div>
            </div>

            {/* Dust */}
            <div className="text-center">
              <div className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">100%</div>
              <div className="text-gray-600 font-medium">Protection poussière</div>
              <div className="text-sm text-gray-500 mt-1">Étanchéité complète</div>
            </div>
          </div>
        </div>

        {/* Testimonial */}
        <div className="bg-gradient-to-r from-aluminum-700 to-aluminum-800 rounded-xl shadow-2xl p-8 md:p-12 text-white">
          <div className="flex items-start">
            <svg className="w-12 h-12 text-aluminum-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <div className="ml-6">
              <p className="text-xl md:text-2xl font-medium leading-relaxed mb-4">
                Investir dans la qualité m'a permis d'économiser des milliers de dinars par an.
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-aluminum-600 rounded-full flex items-center justify-center text-xl font-bold">
                  C
                </div>
                <div className="ml-4">
                  <div className="font-semibold">Client satisfait</div>
                  <div className="text-sm text-aluminum-300">Propriétaire depuis 2 ans</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ROI Calculation */}
        <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-6">
            Retour sur investissement
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border-2 border-green-200">
              <div className="text-sm text-gray-600 mb-2">Économies mensuelles</div>
              <div className="text-3xl font-bold text-green-600">6 000 DZD</div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border-2 border-blue-200">
              <div className="text-sm text-gray-600 mb-2">Économies annuelles</div>
              <div className="text-3xl font-bold text-blue-600">72 000 DZD</div>
            </div>
          </div>
          <div className="mt-6 text-center text-gray-600">
            <p className="text-lg">Plus les avantages inestimables de :</p>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium">Confort acoustique</span>
              <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium">Propreté permanente</span>
              <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium">Luminosité optimale</span>
              <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium">Valeur immobilière</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-aluminum-800 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg font-medium">Fenêtres Aluminium de Qualité</p>
          <p className="mt-2 text-aluminum-300">Investissez dans votre confort et vos économies</p>
        </div>
      </footer>
    </main>
  );
}
