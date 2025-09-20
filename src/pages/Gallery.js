import React, { useState } from 'react';
import Button from '../components/Button';

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryItems = [
    {
      id: 1,
      category: 'classroom',
      title: 'Modern Classroom Setup',
      description: 'Well-equipped classrooms with interactive learning tools',
      icon: 'fas fa-chalkboard'
    },
    {
      id: 2,
      category: 'classroom',
      title: 'Interactive Learning Session',
      description: 'Students engaged in active learning activities',
      icon: 'fas fa-users'
    },
    {
      id: 3,
      category: 'students',
      title: 'Graduation Ceremony',
      description: 'Celebrating student achievements and success',
      icon: 'fas fa-graduation-cap'
    },
    {
      id: 4,
      category: 'students',
      title: 'Student Awards',
      description: 'Recognizing outstanding academic performance',
      icon: 'fas fa-trophy'
    },
    {
      id: 5,
      category: 'events',
      title: 'Annual Day Celebration',
      description: 'Students showcasing their talents and skills',
      icon: 'fas fa-calendar-alt'
    },
    {
      id: 6,
      category: 'events',
      title: 'Science Exhibition',
      description: 'Students presenting innovative science projects',
      icon: 'fas fa-microscope'
    },
    {
      id: 7,
      category: 'facilities',
      title: 'Library & Study Hall',
      description: 'Quiet space for focused study and research',
      icon: 'fas fa-book-open'
    },
    {
      id: 8,
      category: 'facilities',
      title: 'Science Laboratory',
      description: 'Fully equipped lab for practical learning',
      icon: 'fas fa-flask'
    },
    {
      id: 9,
      category: 'facilities',
      title: 'Computer Laboratory',
      description: 'Modern computer lab for digital learning',
      icon: 'fas fa-desktop'
    },
    {
      id: 10,
      category: 'students',
      title: 'Group Study Sessions',
      description: 'Students collaborating and learning together',
      icon: 'fas fa-handshake'
    },
    {
      id: 11,
      category: 'events',
      title: 'Quiz Competition',
      description: 'Students participating in academic competitions',
      icon: 'fas fa-puzzle-piece'
    },
    {
      id: 12,
      category: 'classroom',
      title: 'Teacher-Student Interaction',
      description: 'Dedicated teachers providing personalized attention',
      icon: 'fas fa-chalkboard-teacher'
    }
  ];

  const videoItems = [
    {
      id: 1,
      title: 'Virtual Academy Tour',
      description: 'Take a virtual walk through our modern facilities',
      icon: 'fas fa-play-circle'
    },
    {
      id: 2,
      title: 'Student Success Stories',
      description: 'Hear from our successful students about their journey',
      icon: 'fas fa-play-circle'
    },
    {
      id: 3,
      title: 'Annual Day Celebration',
      description: 'Highlights from our annual day celebrations',
      icon: 'fas fa-play-circle'
    }
  ];

  const filteredItems = galleryItems.filter(item => 
    activeFilter === 'all' || item.category === activeFilter
  );

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
  };

  const handleImageClick = (item) => {
    setSelectedImage(item);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div>
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Gallery</h1>
          <p>Explore our vibrant learning environment and student activities</p>
        </div>
      </section>

      {/* Gallery Filter */}
      <section className="gallery-filter">
        <div className="container">
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => handleFilterClick('all')}
            >
              All
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'classroom' ? 'active' : ''}`}
              onClick={() => handleFilterClick('classroom')}
            >
              Classrooms
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'students' ? 'active' : ''}`}
              onClick={() => handleFilterClick('students')}
            >
              Students
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'events' ? 'active' : ''}`}
              onClick={() => handleFilterClick('events')}
            >
              Events
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'facilities' ? 'active' : ''}`}
              onClick={() => handleFilterClick('facilities')}
            >
              Facilities
            </button>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="image-gallery">
        <div className="container">
          <div className="gallery-grid">
            {filteredItems.map((item) => (
              <div 
                key={item.id} 
                className="gallery-item" 
                onClick={() => handleImageClick(item)}
              >
                <div className="gallery-image">
                  <div className="image-placeholder">
                    <i className={item.icon}></i>
                    <p>{item.title}</p>
                  </div>
                  <div className="gallery-overlay">
                    <i className="fas fa-search-plus"></i>
                  </div>
                </div>
                <div className="gallery-caption">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Gallery */}
      <section className="video-gallery">
        <div className="container">
          <div className="section-header">
            <h2>Video Gallery</h2>
            <p className="section-subtitle">Watch our students and academy in action</p>
          </div>
          <div className="video-grid">
            {videoItems.map((video) => (
              <div key={video.id} className="video-item">
                <div className="video-placeholder">
                  <i className={video.icon}></i>
                  <p>{video.title}</p>
                </div>
                <div className="video-caption">
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="modal" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close" onClick={closeModal}>&times;</span>
            <div className="modal-image">
              <div className="image-placeholder">
                <i className={selectedImage.icon}></i>
                <p>{selectedImage.title}</p>
              </div>
            </div>
            <div className="modal-caption">
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}

      {/* Call to Action */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Experience Our Learning Environment</h2>
            <p>Visit Srijan Academy and see for yourself what makes us special</p>
            <div className="cta-buttons">
              <Button href="/contact" variant="primary">Schedule a Visit</Button>
              <Button href="/admissions" variant="outline">Apply Now</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
