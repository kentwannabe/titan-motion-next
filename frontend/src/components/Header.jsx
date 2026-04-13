import { useState } from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

function Header({ avatar_url, onNotificationClick }) {
  const [hasNotification, setHasNotification] = useState(true);
  const [avatarError, setAvatarError] = useState(false);

  const resolvedAvatar =
    avatarError || !avatar_url
      ? 'https://placehold.co/150x150/e2e8f0/64748b?text=User'
      : avatar_url;

  const handleBellClick = () => {
    setHasNotification(false);
    if (typeof onNotificationClick === 'function') {
      onNotificationClick();
    }
  };

  return (
    <header
      className="w-full bg-[#F8F8FA]"
      aria-label="App header"
    >
      <div className="max-w-[390px] mx-auto flex items-center justify-between px-6 pt-4 pb-2">

        {/* Avatar — left */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
          className="relative flex-shrink-0"
        >
          <div
            className="w-[44px] h-[44px] rounded-full overflow-hidden border-2 border-white/30 shadow-sm bg-white/20"
            aria-label="User avatar"
          >
            <img
              src={resolvedAvatar}
              alt="User avatar"
              onError={() => setAvatarError(true)}
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Spacer — center empty (matches reference: no title in top row) */}
        <div className="flex-1" />

        {/* Bell — right, white circular button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
          whileTap={{ scale: 0.93 }}
          onClick={handleBellClick}
          aria-label={hasNotification ? 'View notifications (unread)' : 'View notifications'}
          className="relative flex-shrink-0 w-[46px] h-[46px] rounded-full bg-white flex items-center justify-center shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183460]/40"
        >
          <Icons.Bell
            size={20}
            className="text-[#183460]"
            strokeWidth={2}
          />
          {hasNotification && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 22 }}
              className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-rose-500 border border-white"
              aria-hidden="true"
            />
          )}
        </motion.button>
      </div>
    </header>
  );
}

export default Header;
