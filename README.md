# 🚀 foo-rum - Senior Frontend Developer Challenge

> **A modern, performant social media platform built with cutting-edge React patterns and smooth animations**

[![Next.js](https://img.shields.io/badge/Next.js-15.5.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.1.0-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

## 🎯 **Challenge Overview**

This project demonstrates my expertise in building **enterprise-grade frontend applications** with a focus on:
- **Performance & Scalability** - Optimized rendering and state management
- **User Experience** - Smooth animations and intuitive interactions
- **Code Quality** - Clean architecture and maintainable code
- **Modern Patterns** - Latest React 19 features and best practices

## ✨ **Live Demo**

🔗 **[View Live Application](https://foo-rum-atlys.web.app/)**

## 🏗️ **Technical Architecture**

### **Frontend Stack**
- **Next.js 15** with App Router for optimal performance
- **React 19** with latest concurrent features
- **TypeScript** for type safety and developer experience
- **Tailwind CSS 4** for utility-first styling
- **Zustand** for lightweight state management

### **Key Design Patterns**
- **Component Composition** - Reusable, composable UI components
- **Custom Hooks** - Business logic separation and reusability
- **Service Layer** - Clean API abstraction and error handling
- **Context API** - Efficient state sharing without prop drilling
- **Error Boundaries** - Graceful error handling and recovery

## 🎨 **UI/UX Highlights**

### **Smooth Animations & Micro-interactions**
- **Indicator Transitions** - Smooth sliding indicators for toolbar states
- **Toast Notifications** - Elegant slide-in/out animations
- **Hover Effects** - Subtle opacity and scale transitions

### **Design System**
- **Consistent Spacing** - 4px grid system for pixel-perfect layouts
- **Color Palette** - Semantic color usage with proper contrast
- **Typography** - Inter font with optimized line heights
- **Component Variants** - Flexible component APIs with multiple variants

## 🚧 **Technical Challenges & Solutions**

### **1. Complex Toolbar State Management**
**Challenge:** Managing multiple toolbar states (format, lists, quotes) with smooth indicator animations

**Solution:** Implemented a sophisticated state machine with position calculations and transition timing
```typescript
const handleFormatClick = (format: string) => {
  setActiveFormat(activeFormat === format ? null : format);
  setIndicatorPosition(format === 'bold' ? 0 : format === 'italic' ? 30 : 60);
  setIsSwitching(true);
  setTimeout(() => setIsSwitching(false), 300);
};
```

### **2. Authentication Flow Integration**
**Challenge:** Seamless authentication integration with modal management and toast notifications

**Solution:** Context-based auth state with proper error handling and user feedback
```typescript
const { isAuthenticated, logout } = useAuthContext();
const { showToast } = useToast();
```

## 📦 **Installation & Development**

```bash
# Clone the repository
git clone https://github.com/vivekkumardhakad/foo-rum.git
cd foo-rum

# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Run tests
pnpm test
```

## 🌟 **What Makes This Special**

### **For Me:**
- **Production-Ready Code** - Clean, maintainable, and scalable architecture
- **Modern Best Practices** - Latest React patterns and performance optimizations
- **Attention to Detail** - Smooth animations, proper error handling, and user experience
- **Problem-Solving Skills** - Complex state management and real-time interactions


## 📞 **Let's Connect**

**Vivekkumar Dhakad** - Frontend Developer

- 💼 **[LinkedIn](linkedin.com/in/vivekkumar-dhakad-421234189)**
- 📧 **Email: dhakadv06@gmail.com**
- 🐙 **GitHub: [@vivekkumar](https://github.com/dhakadv06)**

---

<div align="center">

**Built with ❤️ and ☕ by Vivekkumar Dhakad**

*Ready to bring this level of craftsmanship to your team!*

[![GitHub stars](https://img.shields.io/github/stars/vivekkumardhakad/foo-rum?style=social)](https://github.com/dhakadv06/foo-rum)
[![GitHub forks](https://img.shields.io/github/forks/vivekkumardhakad/foo-rum?style=social)](https://github.com/dhakadv06/foo-rum)

</div>
