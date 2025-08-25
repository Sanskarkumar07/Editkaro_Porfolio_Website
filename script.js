 // Smooth scrolling for CTA button
        document.querySelector('.cta-button').addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector('#portfolio').scrollIntoView({
                behavior: 'smooth'
            });
        });

        // Filter functionality
        const filterButtons = document.querySelectorAll('.filter-btn');
        const portfolioItems = document.querySelectorAll('.portfolio-item');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                button.classList.add('active');

                const filterValue = button.getAttribute('data-filter');

                portfolioItems.forEach(item => {
                    if (filterValue === 'all') {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 100);
                    } else {
                        if (item.getAttribute('data-category') === filterValue) {
                            item.style.display = 'block';
                            setTimeout(() => {
                                item.style.opacity = '1';
                                item.style.transform = 'scale(1)';
                            }, 100);
                        } else {
                            item.style.opacity = '0';
                            item.style.transform = 'scale(0.8)';
                            setTimeout(() => {
                                item.style.display = 'none';
                            }, 300);
                        }
                    }
                });
            });
        });

        // Lightbox functionality
        const lightbox = document.getElementById('lightbox');
        const lightboxTitle = document.getElementById('lightbox-title');
        const lightboxDescription = document.getElementById('lightbox-description');
        const closeBtn = document.querySelector('.close-btn');

        portfolioItems.forEach(item => {
            item.addEventListener('click', () => {
                const title = item.querySelector('.item-title').textContent;
                const description = item.querySelector('.item-description').textContent;
                const videoUrl = item.getAttribute('data-video');
                
                lightboxTitle.textContent = title;
                lightboxDescription.innerHTML = description;
                
                // If there's a video URL, create appropriate player
                if (videoUrl) {
                    let videoHTML = '';
                    
                    // Check if it's YouTube or Vimeo
                    if (videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be')) {
                        const videoId = videoUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)?.[1];
                        videoHTML = `<iframe width="100%" height="300" src="https://www.youtube.com/embed/${videoId}" frameborder="0" allowfullscreen style="border-radius: 10px;"></iframe>`;
                    } 
                    else if (videoUrl.includes('vimeo.com')) {
                        const videoId = videoUrl.match(/vimeo\.com\/(\d+)/)?.[1];
                        videoHTML = `<iframe width="100%" height="300" src="https://player.vimeo.com/video/${videoId}" frameborder="0" allowfullscreen style="border-radius: 10px;"></iframe>`;
                    }
                    // Check if it's a direct video file (MP4, WebM, etc.)
                    else if (videoUrl.includes('.mp4') || videoUrl.includes('.webm') || videoUrl.includes('.mov') || videoUrl.includes('pexels.com') || videoUrl.includes('pixabay.com')) {
                        videoHTML = `
                            <video width="100%" height="300" controls style="border-radius: 10px;">
                                <source src="${videoUrl}" type="video/mp4">
                                Your browser does not support the video tag.
                            </video>
                        `;
                    }
                    // Default case for other URLs
                    else {
                        videoHTML = `<p><a href="${videoUrl}" target="_blank" style="color: #ffd700;">Watch Video</a></p>`;
                    }
                    
                    if (videoHTML) {
                        lightboxDescription.innerHTML += `<br><br>${videoHTML}`;
                    }
                }
                
                lightbox.style.display = 'flex';
                
                // Animate lightbox entry
                setTimeout(() => {
                    lightbox.style.opacity = '1';
                }, 10);
            });
        });

        // Auto-play video previews on hover
        const videoElements = document.querySelectorAll('.item-video');
        videoElements.forEach(video => {
            const parentItem = video.closest('.portfolio-item');
            
            parentItem.addEventListener('mouseenter', () => {
                video.play();
            });
            
            parentItem.addEventListener('mouseleave', () => {
                video.pause();
                video.currentTime = 0;
            });
        });

        closeBtn.addEventListener('click', () => {
            lightbox.style.opacity = '0';
            setTimeout(() => {
                lightbox.style.display = 'none';
            }, 300);
        });

        // Close lightbox when clicking outside
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.style.opacity = '0';
                setTimeout(() => {
                    lightbox.style.display = 'none';
                }, 300);
            }
        });

        // Intersection Observer for fade-in animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });

        // Counter animation for stats
        function animateCounters() {
            const counters = document.querySelectorAll('.stat-number');
            
            counters.forEach(counter => {
                const target = counter.textContent;
                const numericValue = parseInt(target.replace(/\D/g, ''));
                const suffix = target.replace(/[0-9]/g, '');
                let current = 0;
                const increment = numericValue / 100;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= numericValue) {
                        current = numericValue;
                        clearInterval(timer);
                    }
                    
                    if (suffix.includes('M')) {
                        counter.textContent = Math.floor(current) + 'M+';
                    } else if (suffix.includes('%')) {
                        counter.textContent = Math.floor(current) + '%';
                    } else if (suffix.includes('/')) {
                        counter.textContent = '24/7';
                    } else {
                        counter.textContent = Math.floor(current) + '+';
                    }
                }, 20);
            });
        }

        // Trigger counter animation when stats section is visible
        const statsSection = document.querySelector('.stats-section');
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statsObserver.observe(statsSection);

        // Add hover effects for portfolio items
        portfolioItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                item.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            item.addEventListener('mouseleave', () => {
                item.style.transform = 'translateY(0) scale(1)';
            });
        });