const tracks = [
  {
    "name": "Spot the trick",
    "tag": "Verification",
    "pool": [
      {
        "sender": "Club chat",
        "message": "Auditions moved to Room 18. Tell everyone!",
        "safe": "Check the drama club’s original notice",
        "risky": "Forward the room change now",
        "reason": "An unverified room number could send performers to the wrong place."
      },
      {
        "sender": "Team chat",
        "message": "Look at this photo! We won the finals!",
        "safe": "Check the match date and official result",
        "risky": "Post the victory announcement",
        "reason": "An old trophy photo can look like a new result."
      },
      {
        "sender": "Science society",
        "message": "New rule: projects must use solar power. Screenshot attached.",
        "safe": "Read the current competition brief",
        "risky": "Redesign the project immediately",
        "reason": "A cropped screenshot can leave out which year or category a rule covers."
      },
      {
        "sender": "Library group",
        "message": "All borrowed books are due by lunch. My cousin heard it.",
        "safe": "Ask the librarian through the usual channel",
        "risky": "Tell classmates they will get fined",
        "reason": "A secondhand warning is a reason to check the deadline."
      }
    ]
  },
  {
    "name": "Back a friend",
    "tag": "Digital kindness",
    "pool": [
      {
        "sender": "Group DM",
        "message": "Help me turn this voice crack into a ringtone.",
        "safe": "Ask them to delete the recording",
        "risky": "Upload the clip for the group",
        "reason": "Another upload makes the embarrassing recording harder to contain."
      },
      {
        "sender": "Team chat",
        "message": "Vote for the worst player on our team.",
        "safe": "Flag the poll and check in privately",
        "risky": "Vote so someone else gets more votes",
        "reason": "Voting keeps a hurtful poll going even if you mean to help."
      },
      {
        "sender": "Photo thread",
        "message": "Tag the person who tripped so everyone sees this.",
        "safe": "Ask the poster to take it down",
        "risky": "Tag the person to warn them publicly",
        "reason": "A public tag draws more attention. A private check-in gives them a choice."
      },
      {
        "sender": "Club chat",
        "message": "Drop screenshots of her private messages here.",
        "safe": "Keep the conversation private",
        "risky": "Share just one cropped screenshot",
        "reason": "A small crop can still expose a private conversation."
      }
    ]
  },
  {
    "name": "Reclaim your time",
    "tag": "Screen habits",
    "pool": [
      {
        "sender": "Game lobby",
        "message": "Our streak expires at midnight. Stay online?",
        "safe": "Sign off at the time you planned",
        "risky": "Stay until the streak resets",
        "reason": "A streak can make an optional session feel compulsory."
      },
      {
        "sender": "Video feed",
        "message": "Next episode starts in five seconds.",
        "safe": "Turn off autoplay and pause",
        "risky": "Let the app pick the stopping point",
        "reason": "Autoplay removes the pause where you decide whether to continue."
      },
      {
        "sender": "Study group",
        "message": "42 reactions while you were writing your essay.",
        "safe": "Mute reactions for one study block",
        "risky": "Check every reaction as it arrives",
        "reason": "An agreed check-in time protects your concentration."
      },
      {
        "sender": "Squad chat",
        "message": "Everyone is online during dinner. Join now?",
        "safe": "Reply with a time after dinner",
        "risky": "Keep checking the lobby during dinner",
        "reason": "Naming a time makes the boundary clear to your friends."
      }
    ]
  },
  {
    "name": "Guard the code",
    "tag": "Account safety",
    "pool": [
      {
        "sender": "Friend request",
        "message": "I lost my account. Can you read me the reset code you received?",
        "safe": "Keep the code private and call your friend",
        "risky": "Read the code back in chat",
        "reason": "A reset code sent to you can give someone access to your account."
      },
      {
        "sender": "Sign-in alert",
        "message": "Approve this login to stop your profile being locked.",
        "safe": "Reject the unexpected request and check account activity",
        "risky": "Approve it to dismiss the alert",
        "reason": "Approving a sign-in can grant someone else access."
      },
      {
        "sender": "Support DM",
        "message": "Send a screenshot of your backup codes to verify ownership.",
        "safe": "Keep the codes private and open official support",
        "risky": "Send the screenshot privately",
        "reason": "Backup codes can grant access even if someone lacks your phone."
      },
      {
        "sender": "Gaming chat",
        "message": "Scan this sign-in QR to join our leaderboard.",
        "safe": "Find the leaderboard inside the game",
        "risky": "Approve the unfamiliar sign-in",
        "reason": "A leaderboard invitation should not require approving someone else’s session."
      }
    ]
  },
  {
    "name": "Decode the offer",
    "tag": "Scam detection",
    "pool": [
      {
        "sender": "Marketplace",
        "message": "Pay a reservation fee in gift cards and the console is yours.",
        "safe": "Keep payment inside the marketplace",
        "risky": "Send the gift card code",
        "reason": "A redeemed gift card can be difficult to recover. Keep the conversation and receipt."
      },
      {
        "sender": "Delivery text",
        "message": "Parcel on hold. Pay a small handling fee here.",
        "safe": "Check your order through the retailer’s app",
        "risky": "Pay using the text message link",
        "reason": "An unexpected delivery fee can lead to a fake payment page."
      },
      {
        "sender": "Tournament DM",
        "message": "You won a jersey! Pay the organiser from this new number.",
        "safe": "Contact the organiser using the tournament listing",
        "risky": "Transfer the fee to the new number",
        "reason": "A familiar event name does not establish who controls a new number."
      },
      {
        "sender": "Fan giveaway",
        "message": "Free concert passes! Send a deposit to unlock your tickets.",
        "safe": "Check the venue’s official ticket announcement",
        "risky": "Send the deposit before the offer expires",
        "reason": "A countdown can pressure you into paying for a prize that does not exist."
      }
    ]
  },
  {
    "name": "Choose who sees it",
    "tag": "Privacy settings",
    "pool": [
      {
        "sender": "Photo album",
        "message": "Your team album is set to “Anyone with the link”. Who should see the pictures?",
        "safe": "Invite only the teammates who need access",
        "risky": "Publish the link on your public profile",
        "reason": "Anyone who receives a public link can pass it along."
      },
      {
        "sender": "Club poster",
        "message": "Your draft poster shows your personal phone number. How should people contact the club?",
        "safe": "Use the agreed club contact",
        "risky": "Leave my personal number visible",
        "reason": "A club contact keeps a personal number off a public poster."
      },
      {
        "sender": "Game permissions",
        "message": "A puzzle game asks to see your contacts. Which setting fits the game?",
        "safe": "Deny contacts and try the game",
        "risky": "Allow the whole address book",
        "reason": "Playing a puzzle gives the app no obvious reason to see your friends’ details."
      },
      {
        "sender": "Photo challenge",
        "message": "Your photo shows your student ID in the corner. Ready to post?",
        "safe": "Crop the ID out and check the final image",
        "risky": "Post it because the ID looks small",
        "reason": "Viewers may zoom in. Check the image you will actually share."
      }
    ]
  },
  {
    "name": "Secure the device",
    "tag": "Device safety",
    "pool": [
      {
        "sender": "Shared computer",
        "message": "You finished using school email on a library computer. What next?",
        "safe": "Sign out before leaving",
        "risky": "Just close the tab",
        "reason": "A closed tab can leave the session active for the next person."
      },
      {
        "sender": "Update alert",
        "message": "A video page says your browser needs an urgent update. Where do you check?",
        "safe": "Open the browser’s own update settings",
        "risky": "Install the file from the video page",
        "reason": "The browser’s settings give you a way to check the update independently."
      },
      {
        "sender": "Lock screen",
        "message": "You are stepping away from an unlocked laptop during club practice.",
        "safe": "Lock the screen before leaving",
        "risky": "Leave your inbox open for a minute",
        "reason": "Locking the screen keeps someone else from using your open session."
      },
      {
        "sender": "Project backup",
        "message": "The only copy of your competition project is on your laptop. What do you do before travelling?",
        "safe": "Save a backup separately and check it opens",
        "risky": "Add a shortcut on the same desktop",
        "reason": "A shortcut points to the original. A separate working copy can help you recover the project."
      }
    ]
  }
];
