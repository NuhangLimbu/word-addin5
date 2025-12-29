// Check if running in Office
export const isInOffice = () => {
  return typeof window !== 'undefined' && 
         window.Office && 
         window.Office.context;
}

// Mock Office functions for development
export const mockOffice = {
  context: {
    document: {
      getSelectedDataAsync: (coercionType, callback) => {
        console.log('Mock: Getting selected text');
        // Return mock selected text
        setTimeout(() => {
          callback({
            status: 'succeeded',
            value: 'This is mock selected text for development. You can test all features without Word.'
          });
        }, 100);
      }
    }
  }
}

// Get Office context (real or mock)
export const getOfficeContext = () => {
  if (isInOffice()) {
    return window.Office;
  } else {
    return mockOffice;
  }
}