import React, { useState } from 'react';
import './App.css';
import { ChevronLeft, ChevronRight, Mail, Phone, Instagram, Facebook } from 'lucide-react';

// Import design images
import design1 from './assets/design1.jpg';
import design2 from './assets/design2.jpg';
import design3 from './assets/design3.jpg';
import design4 from './assets/design4.jpg';
import design5 from './assets/design5.jpg';
import design6 from './assets/design6.jpg';

const BookPortfolio = () => {
  const [currentPage, setCurrentPage] = useState(0);

  const pages = [
    {
      id: 'cover',
      type: 'cover',
      content: {
        title: 'أنس الشعبي',
        subtitle: 'مصمم جرافيك لوسائل التواصل الاجتماعي',
        description: 'أهلاً وسهلاً بكم في معرض أعمالي التصميمية'
      }
    },
    {
      id: 'about',
      type: 'about',
      content: {
        title: 'من أنا؟',
        description: 'أنا أنس الشعبي، مصمم جرافيك متخصص في تصميم المحتوى لوسائل التواصل الاجتماعي. أقدم تصاميم إبداعية ومبتكرة تساعد العلامات التجارية على التميز والوصول لجمهورها المستهدف.',
        skills: ['تصميم منشورات إنستغرام', 'تصميم أغلفة فيسبوك', 'تصميم القصص التفاعلية', 'تصميم الهوية البصرية', 'تصميم الإعلانات الرقمية']
      }
    },
    {
      id: 'design1',
      type: 'portfolio',
      content: {
        title: 'تصاميم متنوعة',
        image: design1,
        description: 'مجموعة من التصاميم المتنوعة لوسائل التواصل الاجتماعي'
      }
    },
    {
      id: 'design2',
      type: 'portfolio',
      content: {
        title: 'تصاميم إبداعية',
        image: design2,
        description: 'تصاميم ملونة وجذابة للمنصات الرقمية'
      }
    },
    {
      id: 'design3',
      type: 'portfolio',
      content: {
        title: 'محتوى تسويقي',
        image: design3,
        description: 'تصاميم تسويقية احترافية لزيادة التفاعل'
      }
    },
    {
      id: 'design4',
      type: 'portfolio',
      content: {
        title: 'قوالب إنستغرام',
        image: design4,
        description: 'قوالب عصرية ومتجاوبة لمنشورات إنستغرام'
      }
    },
    {
      id: 'design5',
      type: 'portfolio',
      content: {
        title: 'تصاميم تجارية',
        image: design5,
        description: 'تصاميم للعلامات التجارية والشركات'
      }
    },
    {
      id: 'design6',
      type: 'portfolio',
      content: {
        title: 'محتوى رقمي',
        image: design6,
        description: 'تصاميم متطورة للمحتوى الرقمي'
      }
    },
    {
      id: 'contact',
      type: 'contact',
      content: {
        title: 'تواصل معي',
        description: 'هل تريد تصميماً مميزاً لعلامتك التجارية؟',
        contact: {
          email: 'anass.chaabi@example.com',
          phone: '+212 6XX XXX XXX',
          instagram: '@anass_designs',
          facebook: 'Anass Chaabi Designs'
        }
      }
    }
  ];

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const renderPageContent = (page) => {
    switch (page.type) {
      case 'cover':
        return (
          <div className="page-content">
            <h1 className="hero-title">{page.content.title}</h1>
            <p className="hero-subtitle">{page.content.subtitle}</p>
            <p className="text-lg text-gray-600">{page.content.description}</p>
          </div>
        );

      case 'about':
        return (
          <div className="page-content">
            <h2 className="text-4xl font-bold mb-6 text-gray-800">{page.content.title}</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">{page.content.description}</p>
            <div className="w-full max-w-md">
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">خدماتي:</h3>
              <ul className="space-y-3">
                {page.content.skills.map((skill, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-3"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );

      case 'portfolio':
        return (
          <div className="page-content">
            <h2 className="text-3xl font-bold mb-4 text-gray-800">{page.content.title}</h2>
            <img 
              src={page.content.image} 
              alt={page.content.title}
              className="design-showcase"
            />
            <p className="text-lg text-gray-600 mt-4">{page.content.description}</p>
          </div>
        );

      case 'contact':
        return (
          <div className="page-content">
            <h2 className="text-4xl font-bold mb-6 text-gray-800">{page.content.title}</h2>
            <p className="text-xl text-gray-600 mb-8">{page.content.description}</p>
            
            <div className="contact-info">
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-3">
                  <Mail size={24} />
                  <span>{page.content.contact.email}</span>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <Phone size={24} />
                  <span>{page.content.contact.phone}</span>
                </div>
              </div>
              
              <div className="social-links">
                <a href="#" className="social-link">
                  <Instagram size={20} className="inline mr-2" />
                  {page.content.contact.instagram}
                </a>
                <a href="#" className="social-link">
                  <Facebook size={20} className="inline mr-2" />
                  Facebook
                </a>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="book-container">
      <div className="book">
        <div className="book-page">
          <div className="page-content">
            {renderPageContent(pages[currentPage])}
          </div>
        </div>
      </div>

      <div className="page-indicator">
        صفحة {currentPage + 1} من {pages.length}
      </div>

      <div className="navigation">
        <button 
          className="nav-button" 
          onClick={prevPage} 
          disabled={currentPage === 0}
        >
          <ChevronLeft size={20} className="inline mr-1" />
          السابق
        </button>
        <button 
          className="nav-button" 
          onClick={nextPage} 
          disabled={currentPage === pages.length - 1}
        >
          التالي
          <ChevronRight size={20} className="inline ml-1" />
        </button>
      </div>
    </div>
  );
};

export default BookPortfolio;
