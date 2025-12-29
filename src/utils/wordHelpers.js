// Word operations helper with development fallbacks

export const getSelectedText = async () => {
  return new Promise((resolve) => {
    if (typeof Office !== 'undefined' && Office.context) {
      // Real Office environment
      Office.context.document.getSelectedDataAsync(
        Office.CoercionType.Text,
        (result) => {
          if (result.status === Office.AsyncResultStatus.Succeeded) {
            resolve(result.value);
          } else {
            resolve('');
          }
        }
      );
    } else {
      // Development environment - return mock data
      console.log('📝 Development mode: Using mock selected text');
      const mockText = "This is sample text selected in Word. In development mode, we use mock data so you can test all features without actually having Word open. The AI summarizer and auto-corrector will work with this text.";
      resolve(mockText);
    }
  });
};

export const insertTextAtSelection = async (text) => {
  if (typeof Word !== 'undefined') {
    // Real Word environment
    return Word.run(async (context) => {
      const range = context.document.getSelection();
      range.insertText(text, 'Replace');
      await context.sync();
    });
  } else {
    // Development environment - just log
    console.log('📝 Development mode: Would insert text:', text.substring(0, 50) + '...');
    return Promise.resolve();
  }
};

export const showNotification = (message, type = 'info') => {
  if (typeof Office !== 'undefined') {
    // Show in Office notification
    Office.context.mailbox.displayNotification(message, { 
      type: type === 'error' ? 'error' : 'informationalMessage' 
    });
  } else {
    // Development - use alert
    alert(message);
  }
};