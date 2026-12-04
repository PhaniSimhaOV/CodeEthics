import { TestimonialCardProps } from '@/components/cards/testimonial-card'
import { TwoColumnLayoutProps } from '@/components/layout/two-column-layout'

export const services = [
  {
    id: 1,
    title: 'AMS Engagement',
    description:
      'Optimize digital transformation with our Application Management Services, ensuring peak performance, scalability, and enhanced security.',
    image: '/images/icons/sr-icon1.png',
    hoverImage: '/images/icons/sr-icon1-hover.png',
  },
  {
    id: 2,
    title: 'Product Integration',
    description:
      'Integrate our tailored products to boost operational efficiency, productivity, and alignment with business goals.',
    image: '/images/icons/sr-icon2.png',
    hoverImage: '/images/icons/sr-icon2-hover.png',
  },
  {
    id: 3,
    title: 'Application Modernization',
    description:
      'Revitalize legacy applications to improve functionality, enhance user experience, and achieve significant cost savings.',
    image: '/images/icons/sr-icon3.png',
    hoverImage: '/images/icons/sr-icon3-hover.png',
  },
  {
    id: 4,
    title: 'Technology Transformation',
    description:
      'Adopt innovative solutions that drive growth, foster creativity, and empower long-term business success.',
    image: '/images/icons/sr-icon4.png',
    hoverImage: '/images/icons/sr-icon4-hover.png',
  },
  {
    id: 5,
    title: 'CRM Solutions',
    description:
      'Build stronger customer relationships with our customized CRM solutions, tailored to your unique business needs.',
    image: '/images/icons/sr-icon5.png',
    hoverImage: '/images/icons/sr-icon5-hover.png',
  },
  {
    id: 6,
    title: 'CMS Solutions',
    description:
      'Enhance your content management with our flexible, intuitive CMS that allows seamless updates and efficient workflows.',
    image: '/images/icons/sr-icon6.png',
    hoverImage: '/images/icons/sr-icon6-hover.png',
  },
  {
    id: 7,
    title: 'ERP Solutions',
    description:
      'Streamline your business processes with our comprehensive ERP solutions, ensuring smooth operations and real-time insights.',
    image: '/images/icons/sr-icon7.png',
    hoverImage: '/images/icons/sr-icon7-hover.png',
  },
  {
    id: 8,
    title: 'Mobile & Web Applications',
    description:
      'Engage your audience with responsive, secure mobile and web applications designed for optimal user experiences.',
    image: '/images/icons/sr-icon8.png',
    hoverImage: '/images/icons/sr-icon8-hover.png',
  },
  {
    id: 9,
    title: 'Data Migration & Management',
    description:
      'Ensure smooth transitions and secure data management to support informed decision-making and business growth.',
    image: '/images/icons/sr-icon9.png',
    hoverImage: '/images/icons/sr-icon9-hover.png',
  },
  {
    id: 10,
    title: 'AI & ML',
    description:
      'Leverage AI and Machine Learning to automate processes, gain actionable insights, and fuel ongoing innovation.',
    image: '/images/icons/sr-icon10.png',
    hoverImage: '/images/icons/sr-icon10-hover.png',
  },
  {
    id: 11,
    title: 'Cloud Services',
    description:
      'Empower your business with secure, reliable cloud solutions offering on-demand access and scalable infrastructure.',
    image: '/images/icons/sr-icon11.png',
    hoverImage: '/images/icons/sr-icon11-hover.png',
  },
  {
    id: 12,
    title: 'SAP Solutions',
    description:
      'Implement, upgrade, and support SAP across all modules to keep your core business processes connected and efficient.',
    image: '/images/icons/sr-icon7.png',
    hoverImage: '/images/icons/sr-icon7-hover.png',
  },
  {
    id: 13,
    title: 'Oracle Fusion & EBS',
    description:
      'Implement, migrate, and support Oracle Fusion Cloud and E-Business Suite applications tailored to your business processes.',
    image: '/images/icons/sr-icon5.png',
    hoverImage: '/images/icons/sr-icon5-hover.png',
  },
  {
    id: 14,
    title: 'Staff Augmentation',
    description:
      'Scale your team quickly with experienced engineers who integrate with your processes and can be deployed on demand.',
    image: '/images/icons/sr-icon2.png',
    hoverImage: '/images/icons/sr-icon2-hover.png',
  },
]

export const servicesPageWhatWeDo: TwoColumnLayoutProps = {
  image: '/images/pexels-kampus-8204322.jpg',
  caption: 'What do We Do',
  title: 'Unleash the Power of Ethical Innovation',
  description:
    "In today's rapidly evolving world, innovation isn't just about creating new technologies—it's about creating meaningful solutions that prioritize integrity, responsibility, and sustainability. Ethical innovation goes beyond mere advancement; it is about ensuring that progress serves not only the bottom line but also society and the planet. At its core, ethical innovation is about making thoughtful decisions that balance technological progress with the well-being of individuals, communities, and the environment. It challenges businesses and innovators to ask: How can we create new opportunities without compromising the values that matter most?",
  buttonText: 'Discover More',
  buttonVariant: 'default',
  className: 'md:pt-32',
}

export const servicesPageServices = {
  title: 'Innovative IT Solutions, Tailored for Creative Excellence.',
  description:
    'Empowering creative agencies with innovative IT solutions designed to streamline workflows and ignite imagination. Let technology fuel your creativity and drive success',
  image: '/images/bg/business-meeting.webp',
}

export const testimonialList: TestimonialCardProps[] = [
  {
    name: 'Talal Ibrahim',
    quote:
      'We would like to express my appreciation for Code Ethics professionals. Their expertise, creativity and efficient collaboration significantly enhanced our project. We have received very positive feedback from our client. Thank you for delivering top-notch talent and we look forward to a continued collaboration!',
    company: 'BBI',
  },
  {
    name: 'Equellence',
    quote:
      'We are delighted with the exceptional service provided by the team at Code Ethics. Their professionalism, innovative solutions, and seamless collaboration were instrumental in the success of our project. The positive response from our stakeholders speaks volumes. Thank you for your outstanding work, and we eagerly anticipate future collaborations!',
    company: 'Equellence',
  },
]

export const servicesMarquee = [
  'AMS Engagement',
  'Product Integration',
  'Application Modernization',
  'Technology Transformation',
  'CRM Solutions',
  'CMS Solutions',
  'ERP Solutions',
  'Mobile & Web Applications',
  'Data Migration and Management',
  'AI/ML',
  'Cloud Services',
  'SAP Solutions',
  'Oracle Fusion & EBS',
  'Staff Augmentation',
]
