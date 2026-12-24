window.RGS = window.RGS || {};

window.RGS.Haptics = {
 vibrar: function(tipo) {
  try {
   const app = window.Telegram && window.Telegram.WebApp;
   if (app && app.HapticFeedback) {
    app.HapticFeedback.impactOccurred(tipo || 'light');
   }
  } catch (e) {}
 },
 
 light: function() { this.vibrar('light'); },
 medium: function() { this.vibrar('medium'); },
 heavy: function() { this.vibrar('heavy'); },
 success: function() {
  try {
   const app = window.Telegram && window.Telegram.WebApp;
   if (app && app.HapticFeedback) app.HapticFeedback.notificationOccurred('success');
  } catch (e) {}
 },
 error: function() {
  try {
   const app = window.Telegram && window.Telegram.WebApp;
   if (app && app.HapticFeedback) app.HapticFeedback.notificationOccurred('error');
  } catch (e) {}
 }
};