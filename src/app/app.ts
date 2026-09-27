import {
  AfterViewInit,
  Component,
  HostListener,
  OnDestroy,
  signal,
} from '@angular/core';
import type * as THREE from 'three';

interface Service {
  title: string;
  description: string;
  icon: string;
  tags: string[];
}

interface Stat {
  value: string;
  label: string;
}

interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

interface PortfolioItem {
  title: string;
  category: string;
  review: string;
  reviewer: string;
  rating: number;
  href?: string;
  preview: 'cargo' | 'tiffin' | 'brochure';
  status: string;
}

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements AfterViewInit, OnDestroy {
  protected readonly mobileMenuOpen = signal(false);
  protected readonly navScrolled = signal(false);
  protected readonly currentYear = new Date().getFullYear();

  private observer?: IntersectionObserver;
  private listeningRoomRenderer?: THREE.WebGLRenderer;
  private listeningRoomScene?: THREE.Scene;
  private listeningRoomResizeObserver?: ResizeObserver;
  private listeningRoomResizeHandler?: () => void;
  private listeningRoomAnimationFrame?: number;
  private pointerX = 0;
  private pointerY = 0;
  private pageScrollY = 0;

  private readonly handlePointerMove = (event: PointerEvent): void => {
    this.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
    this.pointerY = (event.clientY / window.innerHeight) * 2 - 1;
    document.documentElement.style.setProperty('--cursor-x', `${event.clientX}px`);
    document.documentElement.style.setProperty('--cursor-y', `${event.clientY}px`);
    document.documentElement.style.setProperty('--cursor-tilt-x', `${this.pointerX * 2}deg`);
    document.documentElement.style.setProperty('--cursor-tilt-y', `${this.pointerY * -3}deg`);
  };

  protected readonly navLinks = [
    { label: 'Services', href: '#services' },
    {
      label: 'Listening Room',
      href: 'https://thelisteningroom-krypton.blogspot.com/?m=1',
      external: true,
    },
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ];

  protected readonly stats: Stat[] = [
    { value: '50+', label: 'Projects Delivered' },
    { value: '30+', label: 'Happy Clients' },
    { value: '9', label: 'Core Services' },
    { value: '24/7', label: 'Support Available' },
  ];

  protected readonly services: Service[] = [
    {
      title: 'Web Development & Landing Pages',
      description:
        'High-performance websites and conversion-focused landing pages built with modern frameworks, optimized for speed and SEO.',
      icon: 'web',
      tags: ['React', 'Angular', 'Next.js', 'Responsive'],
    },
    {
      title: 'App Development',
      description:
        'Native and cross-platform mobile applications with intuitive interfaces, robust backends, and seamless user experiences.',
      icon: 'app',
      tags: ['iOS', 'Android', 'Flutter', 'React Native'],
    },
    {
      title: 'AI Voice Agent',
      description:
        'Intelligent voice assistants powered by AI that handle customer support, bookings, and conversations around the clock.',
      icon: 'ai',
      tags: ['NLP', 'Automation', '24/7', 'Smart Routing'],
    },
    {
      title: 'UI/UX Design',
      description:
        'User-centered design that blends aesthetics with usability — wireframes, prototypes, and pixel-perfect interfaces.',
      icon: 'design',
      tags: ['Figma', 'Prototyping', 'User Research', 'Design Systems'],
    },
    {
      title: 'Logo Design',
      description:
        'Memorable brand identities and logos that capture your essence and stand out across every platform and medium.',
      icon: 'logo',
      tags: ['Branding', 'Vector', 'Guidelines', 'Variations'],
    },
    {
      title: 'Resume & Script Writing',
      description:
        'Professionally crafted resumes, cover letters, and scripts that tell your story compellingly and land opportunities.',
      icon: 'writing',
      tags: ['ATS-Friendly', 'Creative', 'Professional', 'Tailored'],
    },
    {
      title: 'Video Editing',
      description:
        'Polished video content with smooth transitions, color grading, motion graphics, and sound design for any platform.',
      icon: 'video',
      tags: ['Premiere', 'After Effects', 'Reels', 'YouTube'],
    },
    {
      title: 'Poster Creation',
      description:
        'Eye-catching posters and promotional graphics designed to grab attention for events, campaigns, and social media.',
      icon: 'poster',
      tags: ['Print', 'Digital', 'Social Media', 'Events'],
    },
    {
      title: 'Tech Consultation',
      description:
        'Expert guidance on technology strategy, architecture decisions, stack selection, and digital transformation roadmaps.',
      icon: 'consult',
      tags: ['Strategy', 'Architecture', 'Audits', 'Roadmaps'],
    },
  ];

  protected readonly processSteps: ProcessStep[] = [
    {
      step: '01',
      title: 'Discovery',
      description: 'We learn about your goals, audience, and vision to define the perfect solution.',
    },
    {
      step: '02',
      title: 'Strategy & Design',
      description: 'We craft a tailored plan with wireframes, prototypes, and a clear project roadmap.',
    },
    {
      step: '03',
      title: 'Development',
      description: 'Our team builds your project with clean code, regular updates, and rigorous testing.',
    },
    {
      step: '04',
      title: 'Launch & Support',
      description: 'We deploy, optimize, and provide ongoing support to ensure long-term success.',
    },
  ];

  protected readonly starRatings = [1, 2, 3, 4, 5];

  protected readonly portfolioItems: PortfolioItem[] = [
    {
      title: 'Global Cargo Forwarders',
      category: 'Logistics & Freight',
      review:
        'A confident digital presence for a logistics team moving shipments across borders.',
      reviewer: 'Devanjana Mukherjee, Director',
      rating: 5,
      href: 'https://globelcargoforwerder.com/',
      preview: 'cargo',
      status: 'Live project',
    },
    {
      title: 'Tiffin Service',
      category: 'Food & Delivery',
      review:
        'A warm, conversion-focused experience that made our home-food delivery feel premium and easy to trust.',
      reviewer: 'Sagar Bose, Founder',
      rating: 5,
      href: 'https://tiffin-service-nbxdyptoq-1906349-kiitacins-projects.vercel.app/',
      preview: 'tiffin',
      status: 'Live project',
    },
    {
      title: 'Brand Brochure',
      category: 'Print & Brand Design',
      review:
        'A polished brochure that brings our brand story together beautifully across every page.',
      reviewer: 'Krishna Chaubey, Managing Director',
      rating: 5,
      preview: 'brochure',
      status: 'Selected work',
    },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.navScrolled.set(window.scrollY > 20);
    this.pageScrollY = window.scrollY;
    this.updateScrollMotion();
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  ngAfterViewInit(): void {
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    if (typeof IntersectionObserver !== 'undefined') {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
      );

      revealElements.forEach((el) => this.observer?.observe(el));
    } else {
      revealElements.forEach((el) => el.classList.add('visible'));
    }

    this.pageScrollY = window.scrollY;
    this.updateScrollMotion();
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true });
    this.initializeListeningRoomScene();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    window.removeEventListener('pointermove', this.handlePointerMove);
    if (this.listeningRoomResizeHandler) {
      window.removeEventListener('resize', this.listeningRoomResizeHandler);
    }
    this.listeningRoomResizeObserver?.disconnect();
    if (this.listeningRoomAnimationFrame !== undefined) {
      cancelAnimationFrame(this.listeningRoomAnimationFrame);
    }
    this.listeningRoomScene?.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (!mesh.geometry || !mesh.material) return;
      mesh.geometry.dispose();
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      materials.forEach((material) => material.dispose());
    });
    this.listeningRoomRenderer?.dispose();
  }

  private async initializeListeningRoomScene(): Promise<void> {
    const canvas = document.querySelector<HTMLCanvasElement>('#listening-room-scene');
    if (
      !canvas ||
      (typeof WebGLRenderingContext === 'undefined' && typeof WebGL2RenderingContext === 'undefined')
    ) {
      return;
    }

    try {
      const THREE = await import('three');
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      this.listeningRoomRenderer = renderer;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);

      const scene = new THREE.Scene();
      this.listeningRoomScene = scene;
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
      camera.position.set(0, 0, 7);

      scene.add(new THREE.AmbientLight(0xffffff, 2));
      const keyLight = new THREE.PointLight(0x70ffb8, 38);
      keyLight.position.set(-2, 3, 4);
      scene.add(keyLight);
      const rimLight = new THREE.PointLight(0x00e676, 22);
      rimLight.position.set(3, -2, -1);
      scene.add(rimLight);

      const record = new THREE.Group();
      scene.add(record);

      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(1.65, 1.65, 0.1, 96),
        new THREE.MeshStandardMaterial({ color: 0x171d1a, roughness: 0.42, metalness: 0.28 }),
      );
      disc.rotation.x = Math.PI / 2;
      record.add(disc);

      const grooveMaterial = new THREE.MeshStandardMaterial({
        color: 0x46534c,
        roughness: 0.55,
        metalness: 0.3,
      });
      [0.78, 0.91, 1.04, 1.17, 1.3, 1.43, 1.54].forEach((radius) => {
        const groove = new THREE.Mesh(
          new THREE.TorusGeometry(radius, 0.008, 6, 120),
          grooveMaterial,
        );
        groove.position.z = 0.055;
        record.add(groove);
      });

      const label = new THREE.Mesh(
        new THREE.CylinderGeometry(0.48, 0.48, 0.115, 64),
        new THREE.MeshStandardMaterial({ color: 0x00b85f, roughness: 0.38, metalness: 0.2 }),
      );
      label.rotation.x = Math.PI / 2;
      label.position.z = 0.01;
      record.add(label);

      const labelRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.37, 0.009, 6, 80),
        new THREE.MeshStandardMaterial({ color: 0xb0ffd1, roughness: 0.4, metalness: 0.25 }),
      );
      labelRing.position.z = 0.075;
      record.add(labelRing);

      const spindle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.045, 0.125, 24),
        new THREE.MeshStandardMaterial({ color: 0xd5ffe8, metalness: 0.75, roughness: 0.25 }),
      );
      spindle.rotation.x = Math.PI / 2;
      spindle.position.z = 0.015;
      record.add(spindle);

      const orbit = new THREE.Mesh(
        new THREE.TorusGeometry(2.05, 0.009, 6, 140),
        new THREE.MeshBasicMaterial({ color: 0x2dff94, transparent: true, opacity: 0.45 }),
      );
      orbit.rotation.set(0.8, 0.35, 0.2);
      scene.add(orbit);

      const resize = (): void => {
        const bounds = canvas.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return;
        renderer.setSize(bounds.width, bounds.height, false);
        camera.aspect = bounds.width / bounds.height;
        camera.updateProjectionMatrix();
      };
      if (typeof ResizeObserver !== 'undefined') {
        this.listeningRoomResizeObserver = new ResizeObserver(resize);
        this.listeningRoomResizeObserver.observe(canvas.parentElement ?? canvas);
      } else {
        window.addEventListener('resize', resize);
        this.listeningRoomResizeHandler = resize;
      }
      resize();

      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      const clock = new THREE.Clock();
      const render = (): void => {
        const elapsed = clock.getElapsedTime();
        if (!reduceMotion) {
          const scrollInfluence = Math.min(this.pageScrollY / 6000, 1);
          record.rotation.x = THREE.MathUtils.lerp(
            record.rotation.x,
            this.pointerY * 0.2 + scrollInfluence * 0.05,
            0.06,
          );
          record.rotation.y = THREE.MathUtils.lerp(record.rotation.y, this.pointerX * 0.2, 0.06);
          record.rotation.z = elapsed * 0.28 + this.pageScrollY * 0.00014;
          record.position.y =
            Math.sin(elapsed * 0.7) * 0.08 - this.pointerY * 0.06 + scrollInfluence * 0.1;
          orbit.rotation.z = elapsed * -0.08 + this.pointerX * 0.04;
        }
        renderer.render(scene, camera);
        if (!reduceMotion) {
          this.listeningRoomAnimationFrame = requestAnimationFrame(render);
        }
      };
      render();
    } catch {
      this.listeningRoomRenderer?.dispose();
      this.listeningRoomRenderer = undefined;
    }
  }

  private updateScrollMotion(): void {
    document.documentElement.style.setProperty(
      '--page-scroll-depth',
      `${-Math.min(this.pageScrollY * 0.035, 180)}px`,
    );
  }
}
