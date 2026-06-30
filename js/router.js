// AJ Cosmetics - Client-side Hash Router
class Router {
  constructor() {
    this.routes = {};
    window.addEventListener('hashchange', () => this.handleRoute());
    window.addEventListener('load', () => this.handleRoute());
  }

  // Register route path and corresponding render function
  addRoute(path, handler) {
    this.routes[path] = handler;
  }

  // Resolves the current hash route and invokes the matching handler
  handleRoute() {
    const hash = window.location.hash || '#/home';
    let matchedHandler = null;
    let params = {};

    // Check all registered routes
    for (const routePath in this.routes) {
      // Convert path e.g. "product/:id" to regular expression
      const routeRegexSource = '^#/' + routePath
        .replace(/:\w+/g, '([^/]+)')
        .replace(/\//g, '\\/') + '$';
      
      const regex = new RegExp(routeRegexSource);
      const match = hash.match(regex);

      if (match) {
        matchedHandler = this.routes[routePath];
        
        // Extract parameter keys from path (e.g. ['id'])
        const paramNames = (routePath.match(/:\w+/g) || []).map(name => name.substring(1));
        
        // Extract matching parameters from URL
        paramNames.forEach((name, index) => {
          params[name] = match[index + 1];
        });
        break;
      }
    }

    // Scroll back to top on page transition
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (matchedHandler) {
      matchedHandler(params);
    } else {
      // Fallback to Home page if route is unrecognized
      window.location.hash = '#/home';
    }

    // Dispatch a custom event to notify components that the route has changed
    window.dispatchEvent(new CustomEvent('routeChanged', { detail: { hash } }));
  }

  // Navigate programmatically
  navigate(path) {
    window.location.hash = '#/' + path;
  }
}

// Make Router globally available
window.Router = Router;
