# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build Commands
- `npm run dev` - Start development server
- `npm run build` - Type-check and build for production
- `npm run lint` - Run ESLint checks
- `npm run preview` - Preview production build

## Code Style Guidelines
- **Imports**: External deps first, internal components next, utilities last
- **Components**: PascalCase for components/files, function components with explicit return types
- **Types**: Separate type files in `/types`, props interfaces with descriptive names
- **Naming**: Descriptive names that reflect purpose, consistent across similar components
- **TypeScript**: Strict mode enabled, no unused vars/params, explicit return types
- **Styling**: Tailwind CSS for styling, responsive design approach
- **State**: Context API and hooks for state management
- **Error Handling**: Optional chaining, default values, error boundaries
- **File Organization**: Feature-based directory structure
- **Testing**: No test configuration found (add if needed)

Follow existing patterns in the codebase when adding or modifying code.