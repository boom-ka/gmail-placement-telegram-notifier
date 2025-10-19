function checkPlacementMails() {
  var telegramUrl = "https://api.telegram.org/XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX/sendMessage";
  var chatId = "-xXXXXXXX";
  
  try {
    // Get the placement label
    var placementLabel = GmailApp.getUserLabelByName('placement');
    if (!placementLabel) {
      console.log("❌ 'placement' label not found");
      return;
    }
    
    // Get or create the forwarded label
    var forwardedLabel = GmailApp.getUserLabelByName('ForwardedToTelegram') || 
                        GmailApp.createLabel('ForwardedToTelegram');
    
    // SUPER EFFICIENT: Only search emails with placement label that haven't been forwarded
    // This is just 1 API call!
    var searchQuery = 'label:placement -label:ForwardedToTelegram newer_than:1d';
    var threads = GmailApp.search(searchQuery, 0, 5); // Max 5 recent emails
    
    console.log("🔍 Found " + threads.length + " new placement emails");
    
    if (threads.length === 0) {
      return; // Exit early - no API calls wasted!
    }
    
    // Process new emails
    threads.forEach(function(thread) {
      try {
        // Get the latest message in thread (1 API call per thread)
        var messages = thread.getMessages();
        var latestMessage = messages[messages.length - 1];
        
        // Check if it's recent (within last 7 minutes for reliable notification)
        var sevenMinutesAgo = new Date(Date.now() - 7 * 60 * 1000);
        
        if (latestMessage.getDate() > sevenMinutesAgo) {
          var from = latestMessage.getFrom();
          var subject = latestMessage.getSubject() || "(No Subject)";
          var body = latestMessage.getPlainBody();
          var snippet = body.length > 3500 ? body.substring(0, 3500) + "..." : body;
          
          // Create notification message
          var text = "🚨 NEW PLACEMENT EMAIL! 🚨\n\n" +
                     "📩 From: " + from + "\n\n" +
                     "📌 Subject: " + subject + "\n\n" +
                     "🕒 Received: " + latestMessage.getDate().toLocaleString() + "\n\n" +
                     "📝 Content:\n" + snippet;
          
          // Send to Telegram (removed HTML parse mode to avoid entity errors)
          var response = UrlFetchApp.fetch(telegramUrl, {
            "method": "post",
            "contentType": "application/json",
            "payload": JSON.stringify({
              "chat_id": chatId,
              "text": text
            })
          });
          
          if (response.getResponseCode() === 200) {
            // Mark as forwarded to prevent duplicates (1 API call)
            thread.addLabel(forwardedLabel);
            console.log("✅ Sent notification for: " + subject);
          } else {
            console.log("❌ Failed to send telegram message");
          }
        }
        
      } catch (e) {
        console.error("Error processing thread: " + e.toString());
      }
    });
    
  } catch (e) {
    console.error("❌ Main error: " + e.toString());
  }
}

// Optional: Manual function to reset forwarded labels (for testing)
function resetForwardedLabels() {
  var forwardedLabel = GmailApp.getUserLabelByName('ForwardedToTelegram');
  if (forwardedLabel) {
    var threads = forwardedLabel.getThreads(0, 50);
    threads.forEach(function(thread) {
      thread.removeLabel(forwardedLabel);
    });
    console.log("🔄 Reset " + threads.length + " forwarded labels");
  }
}

// Test function to check if everything works
function testPlacementCheck() {
  console.log("🧪 Testing placement email check...");
  checkPlacementMails();
  console.log("✅ Test completed - check logs above");
}
