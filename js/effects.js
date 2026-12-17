    // System variables & State
    const STORAGE_KEY = 'tokichat_builder_config_v5';
    let activeTab = 'bubble';
    let activeCodeTab = 'html';
    let simulationCount = 0;

    // Default Config Set with Community Gift Sub Alert integrated
    const config = {
      bubbleBgColor: '#FFEBF0',
      bubbleBorderColor: '#4E1E00',
      bubbleBorderWidth: 4,
      bubbleBorderRadius: 24,
      bubblePadding: 16,
      bubbleRotation: 0, 
      enableTail: true,
      uniformWidth: false,
      bubbleWidthPct: 80,
      tailWidth: 12,
      tailHeight: 10,
      usernameFontFamily: 'Fredoka', 
      messageFontFamily: 'Fredoka', 
      usernameFontSize: 16, 
      messageFontSize: 18, 
      msgColor: '#4E1E00',
      messageTransform: 'none', 
      overrideNameColor: false,
      nickColor: '#FF85A2',
      chatLimit: 10,
      hideAfter: 0,
      showBadges: true,
      showUsername: true,
      animateBounce: true,
      textAlignment: 'left',
      enableSeparator: false,
      separatorStyle: 'solid',
      separatorThickness: 2,
      separatorColor: '#4E1E00',
      enableShadow: true,
      shadowIntensity: 35,
      bubbleSpacing: 12,
      messageAnimation: 'bounce',
      flowDirection: 'flex-end',
      
      // Moderation settings
      hideCommands: true,
      ignoredUsers: 'StreamElements,sery_bot,',
      
      // Twitch Alert global configuration
      enableAlerts: true,
      showSubMessage: true,
      showCheerMessage: true,
      showTipMessage: true,
      
      // Dynamic Channel Roles configuration
      roles: {
        broadcaster: { name: 'Broadcaster', enabled: true, icon: '👑', fillColor: '#FF85A2', iconColor: '#FFFFFF', nameColor: '#FF6185', expanded: true },
        leadModerator: { name: 'Lead Moderator', enabled: true, icon: '🛡️', fillColor: '#7c52ff', iconColor: '#FFFFFF', nameColor: '#926eff', expanded: false },
        moderator: { name: 'Chat Moderator', enabled: true, icon: '🗡️', fillColor: '#2ecc71', iconColor: '#FFFFFF', nameColor: '#2ecc71', expanded: false },
        vip: { name: 'VIP', enabled: true, icon: '💎', fillColor: '#e056fd', iconColor: '#FFFFFF', nameColor: '#e056fd', expanded: false },
        artist: { name: 'Artist', enabled: true, icon: '🎨', fillColor: '#f39c12', iconColor: '#FFFFFF', nameColor: '#f39c12', expanded: false },
        chatbot: { name: 'Chat Bot', enabled: true, icon: '🤖', fillColor: '#3498db', iconColor: '#FFFFFF', nameColor: '#3498db', expanded: false },
        subscriber: { name: 'Subscriber', enabled: true, icon: '💖', fillColor: '#ff85a2', iconColor: '#FFFFFF', nameColor: '#ff85a2', expanded: false },
        founder: { name: 'Founders', enabled: true, icon: '🏆', fillColor: '#d35400', iconColor: '#FFFFFF', nameColor: '#d35400', expanded: false },
        normal: { name: 'Ordinary Chatters', enabled: true, icon: '👤', fillColor: '#a2948a', iconColor: '#FFFFFF', nameColor: '#4E1E00', expanded: false }
      },

      // Twitch Alerts custom colors configuration (including Community Gift Sub)
      alerts: {
        follower: { name: 'Follower Alert', bgColor: '#a2948a', msgColor: '#ffffff', expanded: false },
        subscriber: { name: 'Subscriber Alert', bgColor: '#ff85a2', msgColor: '#ffffff', expanded: false },
        communityGift: { name: 'Community Gift Sub Alert', bgColor: '#ff6584', msgColor: '#ffffff', expanded: false },
        donation: { name: 'Donation/Tip Alert', bgColor: '#3498db', msgColor: '#ffffff', expanded: false },
        cheer: { name: 'Cheer/Bits Alert', bgColor: '#3498db', msgColor: '#ffffff', expanded: false },
        raid: { name: 'Raid Alert', bgColor: '#FF85A2', msgColor: '#ffffff', expanded: false }
      }
    };

    const defaultConfigSnapshot = JSON.parse(JSON.stringify(config));

    function saveConfigToStorage() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
      } catch (e) {
        // Ignore storage quota / privacy mode errors
      }
    }

    function loadConfigFromStorage() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const saved = JSON.parse(raw);
        if (saved && typeof saved === 'object') {
          const savedRoles = saved.roles;
          const savedAlerts = saved.alerts;
          delete saved.roles;
          delete saved.alerts;
          Object.assign(config, saved);
          if (savedRoles && typeof savedRoles === 'object') {
            Object.keys(config.roles).forEach(roleKey => {
              if (savedRoles[roleKey]) {
                Object.assign(config.roles[roleKey], savedRoles[roleKey]);
              }
            });
          }
          if (savedAlerts && typeof savedAlerts === 'object') {
            Object.keys(config.alerts).forEach(alertKey => {
              if (savedAlerts[alertKey]) {
                Object.assign(config.alerts[alertKey], savedAlerts[alertKey]);
              }
            });
          }
        }
      } catch (e) {
        // Ignore malformed storage data
      }
    }

    // Preloaded Simulation Usernames & Messages for initial load
    const initialSimulatedMessages = [
      {
        displayName: 'kawaii_coder',
        displayColor: '#85C1E9',
        role: 'normal',
        text: 'Hello everyone! Super excited to test this bubble overlay today. 🌟'
      },
      {
        displayName: 'starry_fox',
        displayColor: '#F8C471',
        role: 'vip',
        text: 'The bubble has separate font settings. Try using *markdown* or **bold text**!'
      },
      {
        displayName: 'pink_pancake',
        displayColor: '#FF85A2',
        role: 'subscriber',
        text: 'Wrap text in brackets like [cute chat] to highlight it in color! 💕'
      }
    ];

    // Presets mapping
    const presets = {
      'rounded': {
        bubbleBgColor: '#FFEBF0',
        bubbleBorderColor: '#4E1E00',
        bubbleBorderWidth: 4,
        bubbleBorderRadius: 24,
        bubblePadding: 16,
        bubbleRotation: 0,
        enableTail: true,
        tailDirection: 'left',
        tailWidth: 12,
        tailHeight: 10,
        usernameFontFamily: 'Fredoka',
        messageFontFamily: 'Fredoka',
        usernameFontSize: 16,
        messageFontSize: 18,
        msgColor: '#4E1E00',
        messageTransform: 'none',
        overrideNameColor: false,
        nickColor: '#FF85A2',
      },
      'square-round': {
        bubbleBgColor: '#FFFDF9',
        bubbleBorderColor: '#4E1E00',
        bubbleBorderWidth: 4,
        bubbleBorderRadius: 10,
        bubblePadding: 12,
        bubbleRotation: -2,
        enableTail: true,
        tailDirection: 'left',
        tailWidth: 10,
        tailHeight: 8,
        usernameFontFamily: 'Quicksand',
        messageFontFamily: 'Fredoka',
        usernameFontSize: 14,
        messageFontSize: 16,
        msgColor: '#4E1E00',
        messageTransform: 'none',
        overrideNameColor: false,
        nickColor: '#4E1E00',
      },
      'cloud': {
        bubbleBgColor: '#FFFFFF',
        bubbleBorderColor: '#D6ECFF',
        bubbleBorderWidth: 6,
        bubbleBorderRadius: 35,
        bubblePadding: 18,
        bubbleRotation: 2,
        enableTail: true,
        tailDirection: 'right',
        tailWidth: 16,
        tailHeight: 14,
        usernameFontFamily: 'M PLUS Rounded 1c',
        messageFontFamily: 'Fredoka',
        usernameFontSize: 17,
        messageFontSize: 19,
        msgColor: '#4E1E00',
        messageTransform: 'none',
        overrideNameColor: true,
        nickColor: '#85C1E9',
      },
      'retro': {
        bubbleBgColor: '#FFF5C0',
        bubbleBorderColor: '#4E1E00',
        bubbleBorderWidth: 5,
        bubbleBorderRadius: 0,
        bubblePadding: 12,
        bubbleRotation: 1,
        enableTail: false,
        tailDirection: 'left',
        tailWidth: 10,
        tailHeight: 10,
        usernameFontFamily: 'monospace',
        messageFontFamily: 'monospace',
        usernameFontSize: 13,
        messageFontSize: 15,
        msgColor: '#4E1E00',
        messageTransform: 'none',
        overrideNameColor: true,
        nickColor: '#9b5de5',
      },
      'sharp': {
        bubbleBgColor: '#FFD1BA',
        bubbleBorderColor: '#4E1E00',
        bubbleBorderWidth: 4,
        bubbleBorderRadius: 4,
        bubblePadding: 12,
        bubbleRotation: -1,
        enableTail: true,
        tailDirection: 'left',
        tailWidth: 14,
        tailHeight: 10,
        usernameFontFamily: 'Quicksand',
        messageFontFamily: 'Quicksand',
        usernameFontSize: 14,
        messageFontSize: 16,
        msgColor: '#4E1E00',
        messageTransform: 'none',
        overrideNameColor: false,
        nickColor: '#e76f51',
      },
      'cozy-peach': {
        bubbleBgColor: '#FFE2E7',
        bubbleBorderColor: '#FF85A2',
        bubbleBorderWidth: 3,
        bubbleBorderRadius: 18,
        bubblePadding: 14,
        bubbleRotation: 3,
        enableTail: true,
        tailDirection: 'right',
        tailWidth: 12,
        tailHeight: 10,
        usernameFontFamily: 'Pacifico',
        messageFontFamily: 'Fredoka',
        usernameFontSize: 18,
        messageFontSize: 20,
        msgColor: '#4E1E00',
        messageTransform: 'none',
        overrideNameColor: true,
        nickColor: '#FF6185',
      }
    };

    // Cute markdown parsing helper for bubble chat message body
    function parseMarkdown(text, highlightColor) {
      if (!text) return "";
      const tokens = text.split(/(<[^>]+>)/g);
      for (let i = 0; i < tokens.length; i++) {
        if (tokens[i] && !tokens[i].startsWith('<')) {
          let html = tokens[i];
          
          html = html.replace(/\*\*\*([^\*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
          html = html.replace(/___([^_]+)___/g, '<strong><em>$1</em></strong>');
          
          html = html.replace(/\*\*([^\*]+)\*\*/g, '<strong>$1</strong>');
          html = html.replace(/__([^_]+)__/g, '<strong>$1</strong>');
          
          html = html.replace(/\*([^\*]+)\*/g, '<em>$1</em>');
          html = html.replace(/_([^_]+)_/g, '<em>$1</em>');
          
          html = html.replace(/~~([^~]+)~~/g, '<del>$1</del>');
          
          html = html.replace(/\[([^\]]+)\]/g, `<span style="color: ${highlightColor}; background-color: ${highlightColor}18; font-weight: 700; padding: 2px 6px; border-radius: 4px; border: 1px dashed ${highlightColor};">$1</span>`);
          
          tokens[i] = html;
        }
      }
      return tokens.join('');
    }

    // Helper: compute dynamic shadow string from intensity (10 to 100)
    function computeBubbleShadow(intensityPct) {
      const ratio = Math.max(0, Math.min(100, intensityPct)) / 100;
      const offsetY = Math.round(3 + ratio * 7);
      const blur = Math.round(6 + ratio * 18);
      const spread = Math.round(ratio * 2);
      const alpha = (0.12 + ratio * 0.48).toFixed(2);
      return `0 ${offsetY}px ${blur}px ${spread}px rgba(45, 16, 0, ${alpha})`;
    }

    // Helper: compute drop-shadow filter so speech tail is shadowed seamlessly in OBS
    function computeBubbleDropShadow(intensityPct) {
      const ratio = Math.max(0, Math.min(100, intensityPct)) / 100;
      const offsetY = Math.round(3 + ratio * 6);
      const blur = Math.round(4 + ratio * 12);
      const alpha = (0.15 + ratio * 0.45).toFixed(2);
      return `drop-shadow(0 ${offsetY}px ${blur}px rgba(45, 16, 0, ${alpha}))`;
    }

    // Initialize application on window load
    window.addEventListener('DOMContentLoaded', () => {
      loadConfigFromStorage();

      const tabs = document.querySelectorAll('.tab-btn');
      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          tabs.forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          
          const tabId = tab.getAttribute('data-tab');
          document.querySelectorAll('.tab-panel').forEach(panel => {
            panel.classList.remove('active');
          });
          document.getElementById(`panel-${tabId}`).classList.add('active');
          activeTab = tabId;
        });
      });

      loadRolesPanel();
      loadInitialSimulation();
      syncUIControls();
      updateSettings();
    });

    // Populate initial simulator chat history
    function loadInitialSimulation() {
      const view = document.getElementById('live-chat-viewport');
      view.innerHTML = '';
      initialSimulatedMessages.forEach(msg => {
        appendMessageToSimulator(msg.displayName, msg.displayColor, msg.role, msg.text, false);
      });
    }

    // Build collapsible channel roles and Twitch alerts customization interface dynamically inside sidebar
    function loadRolesPanel() {
      const container = document.getElementById('roles-customization-accordion');
      container.innerHTML = '';

      // Standard roles group header
      const rolesHeader = document.createElement('div');
      rolesHeader.className = 'group-title';
      rolesHeader.style.marginBottom = '12px';
      rolesHeader.innerHTML = '👑 Standard Channel Badges';
      container.appendChild(rolesHeader);

      Object.keys(config.roles).forEach(key => {
        const item = config.roles[key];
        const card = document.createElement('div');
        card.className = `role-customization-item ${item.expanded ? 'expanded' : ''}`;
        card.id = `role-card-${key}`;

        card.innerHTML = `
          <div class="role-customization-header" onclick="toggleRoleCardCollapse('${key}')">
            <div class="role-title-wrapper">
              <span class="role-badge-preview" id="role-pill-${key}" style="background-color: ${item.fillColor}; color: ${item.iconColor};">
                <span id="role-pill-icon-${key}">${item.icon}</span>&nbsp;${item.name}
              </span>
              <span style="width: 8px; height: 8px; border-radius: 50%; background-color: ${item.nameColor}; display: inline-block;" id="role-dot-${key}"></span>
              <span style="font-size: 11px; color: var(--kawaii-gray);">Name Color</span>
            </div>
            <div class="role-header-actions" onclick="event.stopPropagation()">
              <input type="checkbox" id="role-checkbox-${key}" class="role-checkbox" ${item.enabled ? 'checked' : ''} onchange="toggleRoleEnabled('${key}')">
              <span class="role-expand-icon">◀</span>
            </div>
          </div>
          <div class="role-customization-content">
            <div class="form-row">
              <div class="form-item">
                <label>Icon / Emoji</label>
                <input type="text" id="role-input-icon-${key}" class="input-text" value="${item.icon}" oninput="updateRoleField('${key}', 'icon', this.value)">
              </div>
              <div class="form-item">
                <label>Badge Fill Color</label>
                <div class="color-picker-wrapper">
                  <input type="color" id="role-color-fill-${key}" class="color-input" value="${item.fillColor}" oninput="updateRoleField('${key}', 'fillColor', this.value)">
                  <div class="color-hex-label" id="role-hex-fill-${key}" style="font-size: 11px; padding: 6px;">${item.fillColor}</div>
                </div>
              </div>
            </div>
            <div class="role-color-grid">
              <div class="form-item">
                <label>Badge Icon Color</label>
                <div class="color-picker-wrapper">
                  <input type="color" id="role-color-icon-${key}" class="color-input" value="${item.iconColor}" oninput="updateRoleField('${key}', 'iconColor', this.value)">
                  <div class="color-hex-label" id="role-hex-icon-${key}" style="font-size: 11px; padding: 6px;">${item.iconColor}</div>
                </div>
              </div>
              <div class="form-item">
                <label>Username Color</label>
                <div class="color-picker-wrapper">
                  <input type="color" id="role-color-name-${key}" class="color-input" value="${item.nameColor}" oninput="updateRoleField('${key}', 'nameColor', this.value)">
                  <div class="color-hex-label" id="role-hex-name-${key}" style="font-size: 11px; padding: 6px;">${item.nameColor}</div>
                </div>
              </div>
            </div>
          </div>
        `;
        container.appendChild(card);
      });

      // TWITCH ALERTS CUSTOM STYLES HEADER
      const alertsHeader = document.createElement('div');
      alertsHeader.className = 'group-title';
      alertsHeader.style.marginTop = '20px';
      alertsHeader.style.marginBottom = '12px';
      alertsHeader.innerHTML = '🚨 Twitch Alert Styles';
      container.appendChild(alertsHeader);

      Object.keys(config.alerts).forEach(key => {
        const item = config.alerts[key];
        const card = document.createElement('div');
        card.className = `role-customization-item ${item.expanded ? 'expanded' : ''}`;
        card.id = `alert-card-${key}`;

        const alertIcon = (key === 'communityGift') ? '🎁' : '🔔';

        card.innerHTML = `
          <div class="role-customization-header" onclick="toggleAlertCardCollapse('${key}')">
            <div class="role-title-wrapper">
              <span class="role-badge-preview" id="alert-pill-${key}" style="background-color: ${item.bgColor}; color: #ffffff;">
                ${alertIcon}&nbsp;${item.name}
              </span>
              <span style="width: 8px; height: 8px; border-radius: 50%; background-color: ${item.msgColor}; display: inline-block;" id="alert-dot-${key}"></span>
              <span style="font-size: 11px; color: var(--kawaii-gray);">Text Color</span>
            </div>
            <div class="role-header-actions" onclick="event.stopPropagation()">
              <span class="role-expand-icon">◀</span>
            </div>
          </div>
          <div class="role-customization-content">
            <div class="form-row">
              <div class="form-item">
                <label>Alert Bubble BG Color</label>
                <div class="color-picker-wrapper">
                  <input type="color" id="alert-color-bg-${key}" class="color-input" value="${item.bgColor}" oninput="updateAlertField('${key}', 'bgColor', this.value)">
                  <div class="color-hex-label" id="alert-hex-bg-${key}" style="font-size: 11px; padding: 6px;">${item.bgColor}</div>
                </div>
              </div>
              <div class="form-item">
                <label>Alert Message Text Color</label>
                <div class="color-picker-wrapper">
                  <input type="color" id="alert-color-msg-${key}" class="color-input" value="${item.msgColor}" oninput="updateAlertField('${key}', 'msgColor', this.value)">
                  <div class="color-hex-label" id="alert-hex-msg-${key}" style="font-size: 11px; padding: 6px;">${item.msgColor}</div>
                </div>
              </div>
            </div>
          </div>
        `;
        container.appendChild(card);
      });
    }

    function toggleRoleCardCollapse(key) {
      Object.keys(config.alerts).forEach(k => {
        config.alerts[k].expanded = false;
        const card = document.getElementById(`alert-card-${k}`);
        if (card) card.classList.remove('expanded');
      });

      Object.keys(config.roles).forEach(k => {
        if (k === key) {
          config.roles[k].expanded = !config.roles[k].expanded;
          const card = document.getElementById(`role-card-${k}`);
          card.classList.toggle('expanded', config.roles[k].expanded);
        } else {
          config.roles[k].expanded = false;
          const card = document.getElementById(`role-card-${k}`);
          card.classList.remove('expanded');
        }
      });
    }

    function toggleAlertCardCollapse(key) {
      Object.keys(config.roles).forEach(k => {
        config.roles[k].expanded = false;
        const card = document.getElementById(`role-card-${k}`);
        if (card) card.classList.remove('expanded');
      });

      Object.keys(config.alerts).forEach(k => {
        if (k === key) {
          config.alerts[k].expanded = !config.alerts[k].expanded;
          const card = document.getElementById(`alert-card-${k}`);
          if (card) card.classList.toggle('expanded', config.alerts[k].expanded);
        } else {
          config.alerts[k].expanded = false;
          const card = document.getElementById(`alert-card-${k}`);
          if (card) card.classList.remove('expanded');
        }
      });
    }

    function toggleRoleEnabled(key) {
      const checkbox = document.getElementById(`role-checkbox-${key}`);
      config.roles[key].enabled = checkbox.checked;
      updateSettings();
    }

    function updateRoleField(key, field, val) {
      config.roles[key][field] = val;
      
      if (field === 'fillColor') {
        document.getElementById(`role-pill-${key}`).style.backgroundColor = val;
        document.getElementById(`role-hex-fill-${key}`).textContent = val.toUpperCase();

        if (key === 'subscriber') {
          config.alerts.subscriber.bgColor = val;
          const alertColorInput = document.getElementById('alert-color-bg-subscriber');
          if (alertColorInput) alertColorInput.value = val;
          const alertHexLbl = document.getElementById('alert-hex-bg-subscriber');
          if (alertHexLbl) alertHexLbl.textContent = val.toUpperCase();
          const alertPill = document.getElementById('alert-pill-subscriber');
          if (alertPill) alertPill.style.backgroundColor = val;

          config.alerts.communityGift.bgColor = val;
          const commColorInput = document.getElementById('alert-color-bg-communityGift');
          if (commColorInput) commColorInput.value = val;
          const commHexLbl = document.getElementById('alert-hex-bg-communityGift');
          if (commHexLbl) commHexLbl.textContent = val.toUpperCase();
          const commPill = document.getElementById('alert-pill-communityGift');
          if (commPill) commPill.style.backgroundColor = val;
        } else if (key === 'normal') {
          config.alerts.follower.bgColor = val;
          const alertColorInput = document.getElementById('alert-color-bg-follower');
          if (alertColorInput) alertColorInput.value = val;
          const alertHexLbl = document.getElementById('alert-hex-bg-follower');
          if (alertHexLbl) alertHexLbl.textContent = val.toUpperCase();
          const alertPill = document.getElementById('alert-pill-follower');
          if (alertPill) alertPill.style.backgroundColor = val;
        } else if (key === 'chatbot') {
          config.alerts.donation.bgColor = val;
          config.alerts.cheer.bgColor = val;
          ['donation', 'cheer'].forEach(ak => {
            const alertColorInput = document.getElementById(`alert-color-bg-${ak}`);
            if (alertColorInput) alertColorInput.value = val;
            const alertHexLbl = document.getElementById(`alert-hex-bg-${ak}`);
            if (alertHexLbl) alertHexLbl.textContent = val.toUpperCase();
            const alertPill = document.getElementById(`alert-pill-${ak}`);
            if (alertPill) alertPill.style.backgroundColor = val;
          });
        } else if (key === 'broadcaster') {
          config.alerts.raid.bgColor = val;
          const alertColorInput = document.getElementById('alert-color-bg-raid');
          if (alertColorInput) alertColorInput.value = val;
          const alertHexLbl = document.getElementById('alert-hex-bg-raid');
          if (alertHexLbl) alertHexLbl.textContent = val.toUpperCase();
          const alertPill = document.getElementById('alert-pill-raid');
          if (alertPill) alertPill.style.backgroundColor = val;
        }
      } else if (field === 'icon') {
        document.getElementById(`role-pill-icon-${key}`).textContent = val;
      } else if (field === 'iconColor') {
        document.getElementById(`role-pill-${key}`).style.color = val;
        document.getElementById(`role-hex-icon-${key}`).textContent = val.toUpperCase();
      } else if (field === 'nameColor') {
        document.getElementById(`role-dot-${key}`).style.backgroundColor = val;
        document.getElementById(`role-hex-name-${key}`).textContent = val.toUpperCase();
      }

      updateSettings();
    }

    function updateAlertField(key, field, val) {
      config.alerts[key][field] = val;

      if (field === 'bgColor') {
        const pill = document.getElementById(`alert-pill-${key}`);
        if (pill) pill.style.backgroundColor = val;
        const hexLbl = document.getElementById(`alert-hex-bg-${key}`);
        if (hexLbl) hexLbl.textContent = val.toUpperCase();
      } else if (field === 'msgColor') {
        const dot = document.getElementById(`alert-dot-${key}`);
        if (dot) dot.style.backgroundColor = val;
        const hexLbl = document.getElementById(`alert-hex-msg-${key}`);
        if (hexLbl) hexLbl.textContent = val.toUpperCase();
      }

      updateSettings();
    }

    // Sync input fields to current config state
    function syncUIControls() {
      document.getElementById('color-bubble-fill').value = config.bubbleBgColor;
      document.getElementById('hex-bubble-fill').textContent = config.bubbleBgColor.toUpperCase();
      
      document.getElementById('color-bubble-stroke').value = config.bubbleBorderColor;
      document.getElementById('hex-bubble-stroke').textContent = config.bubbleBorderColor.toUpperCase();
      
      document.getElementById('input-bubble-stroke-width').value = config.bubbleBorderWidth;
      document.getElementById('val-bubble-stroke-width').textContent = config.bubbleBorderWidth;
      
      document.getElementById('input-bubble-radius').value = config.bubbleBorderRadius;
      document.getElementById('val-bubble-radius').textContent = config.bubbleBorderRadius;
      
      document.getElementById('input-bubble-padding').value = config.bubblePadding;
      document.getElementById('val-bubble-padding').textContent = config.bubblePadding;

      document.getElementById('input-bubble-rotation').value = config.bubbleRotation;
      document.getElementById('val-bubble-rotation').textContent = (config.bubbleRotation > 0 ? '+' : '') + config.bubbleRotation + '°';
      
      document.getElementById('checkbox-enable-tail').checked = config.enableTail;
      
      document.getElementById('checkbox-uniform-width').checked = config.uniformWidth;
      document.getElementById('input-bubble-width-pct').value = config.bubbleWidthPct;
      document.getElementById('val-bubble-width-pct').textContent = config.bubbleWidthPct + '%';

      const widthSliderWrapper = document.getElementById('uniform-width-slider-wrapper');
      if (config.uniformWidth) {
        widthSliderWrapper.style.opacity = '1';
        widthSliderWrapper.style.pointerEvents = 'auto';
      } else {
        widthSliderWrapper.style.opacity = '0.5';
        widthSliderWrapper.style.pointerEvents = 'none';
      }

      document.getElementById('checkbox-enable-shadow').checked = config.enableShadow;
      document.getElementById('input-shadow-intensity').value = config.shadowIntensity;
      document.getElementById('val-shadow-intensity').textContent = config.shadowIntensity + '%';

      const shadowSliderWrapper = document.getElementById('shadow-intensity-wrapper');
      if (config.enableShadow) {
        shadowSliderWrapper.style.opacity = '1';
        shadowSliderWrapper.style.pointerEvents = 'auto';
      } else {
        shadowSliderWrapper.style.opacity = '0.5';
        shadowSliderWrapper.style.pointerEvents = 'none';
      }

      document.getElementById('select-username-font').value = config.usernameFontFamily;
      document.getElementById('select-message-font').value = config.messageFontFamily;

      document.getElementById('input-username-size').value = config.usernameFontSize;
      document.getElementById('val-username-size').textContent = config.usernameFontSize;

      document.getElementById('input-font-size').value = config.messageFontSize;
      document.getElementById('val-font-size').textContent = config.messageFontSize;

      document.getElementById('select-text-align').value = config.textAlignment;
      
      document.getElementById('color-message-text').value = config.msgColor;
      document.getElementById('hex-message-text').textContent = config.msgColor.toUpperCase();
      
      document.getElementById('select-text-transform').value = config.messageTransform;

      document.getElementById('checkbox-override-name').checked = config.overrideNameColor;
      document.getElementById('color-nick-text').value = config.nickColor;
      document.getElementById('hex-nick-text').textContent = config.nickColor.toUpperCase();
      
      document.getElementById('input-chat-limit').value = config.chatLimit;
      document.getElementById('val-chat-limit').textContent = config.chatLimit;
      
      document.getElementById('input-bubble-spacing').value = config.bubbleSpacing;
      document.getElementById('val-bubble-spacing').textContent = config.bubbleSpacing;
      
      document.getElementById('input-hide-after').value = config.hideAfter;
      document.getElementById('val-hide-after').textContent = config.hideAfter;
      
      document.getElementById('checkbox-show-badges').checked = config.showBadges;
      document.getElementById('checkbox-show-username').checked = config.showUsername;
      
      document.getElementById('checkbox-animate-bounce').checked = config.animateBounce;
      const animFlowGroup = document.getElementById('message-animations-flow-group');
      if (config.animateBounce) {
        animFlowGroup.style.opacity = '1';
        animFlowGroup.style.pointerEvents = 'auto';
      } else {
        animFlowGroup.style.opacity = '0.5';
        animFlowGroup.style.pointerEvents = 'none';
      }

      document.getElementById('checkbox-enable-alerts').checked = config.enableAlerts;
      document.getElementById('checkbox-show-sub-message').checked = config.showSubMessage;
      document.getElementById('checkbox-show-cheer-message').checked = config.showCheerMessage;
      document.getElementById('checkbox-show-tip-message').checked = config.showTipMessage;

      const alertsSubWrapper = document.getElementById('alerts-sub-toggles-wrapper');
      if (config.enableAlerts) {
        alertsSubWrapper.style.opacity = '1';
        alertsSubWrapper.style.pointerEvents = 'auto';
      } else {
        alertsSubWrapper.style.opacity = '0.5';
        alertsSubWrapper.style.pointerEvents = 'none';
      }

      const nameColorWrapper = document.getElementById('custom-name-color-item');
      if (config.overrideNameColor) {
        nameColorWrapper.style.opacity = '1';
        nameColorWrapper.style.pointerEvents = 'auto';
      } else {
        nameColorWrapper.style.opacity = '0.5';
        nameColorWrapper.style.pointerEvents = 'none';
      }

      document.getElementById('checkbox-enable-separator').checked = config.enableSeparator;
      document.getElementById('select-separator-style').value = config.separatorStyle;
      document.getElementById('input-separator-thickness').value = config.separatorThickness;
      document.getElementById('val-separator-thickness').textContent = config.separatorThickness;
      document.getElementById('color-separator').value = config.separatorColor;
      document.getElementById('hex-separator').textContent = config.separatorColor.toUpperCase();

      const separatorWrapper = document.getElementById('separator-customization-wrapper');
      if (config.enableSeparator) {
        separatorWrapper.style.opacity = '1';
        separatorWrapper.style.pointerEvents = 'auto';
      } else {
        separatorWrapper.style.opacity = '0.5';
        separatorWrapper.style.pointerEvents = 'none';
      }

      document.getElementById('select-message-animation').value = config.messageAnimation;
      document.getElementById('select-flow-direction').value = config.flowDirection;

      document.getElementById('checkbox-hide-commands').checked = config.hideCommands;
      document.getElementById('input-ignored-users').value = config.ignoredUsers;

      const hideText = document.getElementById('hide-after-status-text');
      if (config.hideAfter > 0) {
        hideText.innerHTML = `Messages automatically disappear after <b>${config.hideAfter}s</b>.`;
      } else {
        hideText.innerHTML = 'Messages stay permanently visible.';
      }
    }

    // Load preset configurations
    function loadPreset(presetKey) {
      if (presets[presetKey]) {
        Object.assign(config, presets[presetKey]);
        syncUIControls();
        updateSettings();
        showToast(`Loaded ${presetKey.replace('-', ' ')} preset! 🧁`);
      }
    }

    // Update variables from UI inputs to Config and apply live styles
    function updateSettings() {
      config.bubbleBgColor = document.getElementById('color-bubble-fill').value;
      document.getElementById('hex-bubble-fill').textContent = config.bubbleBgColor.toUpperCase();
      
      config.bubbleBorderColor = document.getElementById('color-bubble-stroke').value;
      document.getElementById('hex-bubble-stroke').textContent = config.bubbleBorderColor.toUpperCase();
      
      config.bubbleBorderWidth = parseInt(document.getElementById('input-bubble-stroke-width').value);
      document.getElementById('val-bubble-stroke-width').textContent = config.bubbleBorderWidth;
      
      config.bubbleBorderRadius = parseInt(document.getElementById('input-bubble-radius').value);
      document.getElementById('val-bubble-radius').textContent = config.bubbleBorderRadius;
      
      config.bubblePadding = parseInt(document.getElementById('input-bubble-padding').value);
      document.getElementById('val-bubble-padding').textContent = config.bubblePadding;

      config.bubbleRotation = parseInt(document.getElementById('input-bubble-rotation').value);
      document.getElementById('val-bubble-rotation').textContent = (config.bubbleRotation > 0 ? '+' : '') + config.bubbleRotation + '°';
      
      config.enableTail = document.getElementById('checkbox-enable-tail').checked;
      
      config.uniformWidth = document.getElementById('checkbox-uniform-width').checked;
      config.bubbleWidthPct = parseInt(document.getElementById('input-bubble-width-pct').value);
      document.getElementById('val-bubble-width-pct').textContent = config.bubbleWidthPct + '%';

      const widthSliderWrapper = document.getElementById('uniform-width-slider-wrapper');
      if (config.uniformWidth) {
        widthSliderWrapper.style.opacity = '1';
        widthSliderWrapper.style.pointerEvents = 'auto';
      } else {
        widthSliderWrapper.style.opacity = '0.5';
        widthSliderWrapper.style.pointerEvents = 'none';
      }

      config.enableShadow = document.getElementById('checkbox-enable-shadow').checked;
      config.shadowIntensity = parseInt(document.getElementById('input-shadow-intensity').value);
      document.getElementById('val-shadow-intensity').textContent = config.shadowIntensity + '%';

      const shadowSliderWrapper = document.getElementById('shadow-intensity-wrapper');
      if (config.enableShadow) {
        shadowSliderWrapper.style.opacity = '1';
        shadowSliderWrapper.style.pointerEvents = 'auto';
      } else {
        shadowSliderWrapper.style.opacity = '0.5';
        shadowSliderWrapper.style.pointerEvents = 'none';
      }

      config.usernameFontFamily = document.getElementById('select-username-font').value;
      config.messageFontFamily = document.getElementById('select-message-font').value;

      config.usernameFontSize = parseInt(document.getElementById('input-username-size').value);
      document.getElementById('val-username-size').textContent = config.usernameFontSize;

      config.messageFontSize = parseInt(document.getElementById('input-font-size').value);
      document.getElementById('val-font-size').textContent = config.messageFontSize;

      config.textAlignment = document.getElementById('select-text-align').value;
      
      config.msgColor = document.getElementById('color-message-text').value;
      document.getElementById('hex-message-text').textContent = config.msgColor.toUpperCase();
      
      config.messageTransform = document.getElementById('select-text-transform').value;

      config.enableAlerts = document.getElementById('checkbox-enable-alerts').checked;
      config.showSubMessage = document.getElementById('checkbox-show-sub-message').checked;
      config.showCheerMessage = document.getElementById('checkbox-show-cheer-message').checked;
      config.showTipMessage = document.getElementById('checkbox-show-tip-message').checked;

      const alertsSubWrapper = document.getElementById('alerts-sub-toggles-wrapper');
      if (config.enableAlerts) {
        alertsSubWrapper.style.opacity = '1';
        alertsSubWrapper.style.pointerEvents = 'auto';
      } else {
        alertsSubWrapper.style.opacity = '0.5';
        alertsSubWrapper.style.pointerEvents = 'none';
      }

      config.overrideNameColor = document.getElementById('checkbox-override-name').checked;
      config.nickColor = document.getElementById('color-nick-text').value;
      document.getElementById('hex-nick-text').textContent = config.nickColor.toUpperCase();
      
      config.chatLimit = parseInt(document.getElementById('input-chat-limit').value);
      document.getElementById('val-chat-limit').textContent = config.chatLimit;
      
      config.bubbleSpacing = parseInt(document.getElementById('input-bubble-spacing').value);
      document.getElementById('val-bubble-spacing').textContent = config.bubbleSpacing;
      
      config.hideAfter = parseInt(document.getElementById('input-hide-after').value);
      document.getElementById('val-hide-after').textContent = config.hideAfter;
      
      config.showBadges = document.getElementById('checkbox-show-badges').checked;
      config.showUsername = document.getElementById('checkbox-show-username').checked;
      
      config.animateBounce = document.getElementById('checkbox-animate-bounce').checked;
      const animFlowGroup = document.getElementById('message-animations-flow-group');
      if (config.animateBounce) {
        animFlowGroup.style.opacity = '1';
        animFlowGroup.style.pointerEvents = 'auto';
      } else {
        animFlowGroup.style.opacity = '0.5';
        animFlowGroup.style.pointerEvents = 'none';
      }

      const nameColorWrapper = document.getElementById('custom-name-color-item');
      if (config.overrideNameColor) {
        nameColorWrapper.style.opacity = '1';
        nameColorWrapper.style.pointerEvents = 'auto';
      } else {
        nameColorWrapper.style.opacity = '0.5';
        nameColorWrapper.style.pointerEvents = 'none';
      }

      const hideText = document.getElementById('hide-after-status-text');
      if (config.hideAfter > 0) {
        hideText.innerHTML = `Messages automatically disappear after <b>${config.hideAfter}s</b>.`;
      } else {
        hideText.innerHTML = 'Messages stay permanently visible.';
      }

      config.enableSeparator = document.getElementById('checkbox-enable-separator').checked;
      config.separatorStyle = document.getElementById('select-separator-style').value;
      config.separatorThickness = parseInt(document.getElementById('input-separator-thickness').value);
      document.getElementById('val-separator-thickness').textContent = config.separatorThickness;
      config.separatorColor = document.getElementById('color-separator').value;
      document.getElementById('hex-separator').textContent = config.separatorColor.toUpperCase();

      const separatorWrapper = document.getElementById('separator-customization-wrapper');
      if (config.enableSeparator) {
        separatorWrapper.style.opacity = '1';
        separatorWrapper.style.pointerEvents = 'auto';
      } else {
        separatorWrapper.style.opacity = '0.5';
        separatorWrapper.style.pointerEvents = 'none';
      }

      config.messageAnimation = document.getElementById('select-message-animation').value;
      config.flowDirection = document.getElementById('select-flow-direction').value;

      config.hideCommands = document.getElementById('checkbox-hide-commands').checked;
      config.ignoredUsers = document.getElementById('input-ignored-users').value;

      // Re-apply live styles in simulated viewport
      applyLiveStylesToSimulator();
      
      // Update code boxes with new defaults/parameters
      updateGeneratedCodeBlocks();

      // Persist builder state locally across page refreshes
      saveConfigToStorage();
    }

    // Apply live styling to simulated chat bubbles instantly
    function applyLiveStylesToSimulator() {
      if (config.textAlignment === 'left') {
        config.tailDirection = 'left';
      } else if (config.textAlignment === 'right') {
        config.tailDirection = 'right';
      } else {
        config.tailDirection = 'center';
      }

      // Determine transform-origin based on alignment so rotated chat & alert bubbles share identical pixel spacing
      let originStr = 'left center';
      if (config.textAlignment === 'right') {
        originStr = 'right center';
      } else if (config.textAlignment === 'center') {
        originStr = 'center center';
      }

      // Standard chat messages
      const bubbleItems = document.querySelectorAll('.sim-msg-row:not(.sim-msg-alert) .sim-msg-bubble');
      bubbleItems.forEach(bubble => {
        bubble.style.backgroundColor = config.bubbleBgColor;
        bubble.style.border = `${config.bubbleBorderWidth}px solid ${config.bubbleBorderColor}`;
        bubble.style.borderRadius = `${config.bubbleBorderRadius}px`;
        bubble.style.padding = `${config.bubblePadding}px`;
        bubble.style.textAlign = config.textAlignment;

        bubble.style.transformOrigin = originStr;
        bubble.style.transform = `rotate(${config.bubbleRotation}deg)`;

        if (config.enableShadow) {
          bubble.style.boxShadow = computeBubbleShadow(config.shadowIntensity);
          bubble.style.filter = computeBubbleDropShadow(config.shadowIntensity);
        } else {
          bubble.style.boxShadow = 'none';
          bubble.style.filter = 'none';
        }
        
        bubble.style.setProperty('--bubble-bg', config.bubbleBgColor);
        bubble.style.setProperty('--bubble-border-width', `${config.bubbleBorderWidth}px`);
        bubble.style.setProperty('--bubble-border-color', config.bubbleBorderColor);
        
        if (config.uniformWidth) {
          bubble.style.width = `${config.bubbleWidthPct}%`;
          bubble.style.maxWidth = '100%';
        } else {
          bubble.style.width = 'fit-content';
          bubble.style.minWidth = 'auto';
          bubble.style.maxWidth = '100%';
        }
        
        bubble.classList.remove('has-tail-left', 'has-tail-right', 'has-tail-center');
        if (config.enableTail && config.tailDirection !== 'none') {
          if (config.tailDirection === 'left') {
            bubble.classList.add('has-tail-left');
          } else if (config.tailDirection === 'right') {
            bubble.classList.add('has-tail-right');
          } else if (config.tailDirection === 'center') {
            bubble.classList.add('has-tail-center');
          }
        }
      });

      // TWITCH ALERTS STYLES APPLICATION (including Community Gift Sub)
      const alertBubbleItems = document.querySelectorAll('.sim-msg-row.sim-msg-alert');
      alertBubbleItems.forEach(alertRow => {
        const type = alertRow.getAttribute('data-alert-type');
        const alertConf = config.alerts[type] || config.alerts['communityGift'] || config.alerts['subscriber'];
        const bubble = alertRow.querySelector('.sim-msg-bubble');
        
        if (bubble && alertConf) {
          bubble.style.backgroundColor = alertConf.bgColor;
          bubble.style.border = `${config.bubbleBorderWidth}px solid ${config.bubbleBorderColor}`;
          bubble.style.borderRadius = `${config.bubbleBorderRadius}px`;
          bubble.style.padding = `${config.bubblePadding}px`;
          bubble.style.textAlign = config.textAlignment;

          // Shared transform-origin anchor ensures identical vertical clearance between chat & alert rows
          bubble.style.transformOrigin = originStr;
          bubble.style.transform = `rotate(${config.bubbleRotation}deg)`;

          if (config.enableShadow) {
            bubble.style.boxShadow = computeBubbleShadow(config.shadowIntensity);
            bubble.style.filter = computeBubbleDropShadow(config.shadowIntensity);
          } else {
            bubble.style.boxShadow = 'none';
            bubble.style.filter = 'none';
          }
          
          bubble.style.setProperty('--bubble-bg', alertConf.bgColor);
          bubble.style.setProperty('--bubble-border-width', `${config.bubbleBorderWidth}px`);
          bubble.style.setProperty('--bubble-border-color', config.bubbleBorderColor);
          
          if (config.uniformWidth) {
            bubble.style.width = `${config.bubbleWidthPct}%`;
            bubble.style.maxWidth = '100%';
          } else {
            bubble.style.width = 'fit-content';
            bubble.style.minWidth = 'auto';
            bubble.style.maxWidth = '100%';
          }
          
          bubble.classList.remove('has-tail-left', 'has-tail-right', 'has-tail-center');
          if (config.enableTail && config.tailDirection !== 'none') {
            if (config.tailDirection === 'left') {
              bubble.classList.add('has-tail-left');
            } else if (config.tailDirection === 'right') {
              bubble.classList.add('has-tail-right');
            } else if (config.tailDirection === 'center') {
              bubble.classList.add('has-tail-center');
            }
          }

          const text = alertRow.querySelector('.sim-msg-text');
          if (text) {
            text.style.fontFamily = `'${config.messageFontFamily}', sans-serif`;
            text.style.fontSize = `${config.messageFontSize}px`;
            text.style.color = alertConf.msgColor;
            text.style.textTransform = config.messageTransform;
          }
        }
      });

      const messageTexts = document.querySelectorAll('.sim-msg-row:not(.sim-msg-alert) .sim-msg-text');
      messageTexts.forEach(text => {
        text.style.fontFamily = `'${config.messageFontFamily}', sans-serif`;
        text.style.fontSize = `${config.messageFontSize}px`;
        text.style.color = config.msgColor;
        text.style.textTransform = config.messageTransform;
      });

      const userNames = document.querySelectorAll('.sim-msg-username');
      userNames.forEach(name => {
        name.style.display = config.showUsername ? 'inline' : 'none';
        name.style.fontFamily = `'${config.usernameFontFamily}', sans-serif`;
        name.style.fontSize = `${config.usernameFontSize}px`;
        
        const role = name.getAttribute('data-sim-role') || 'normal';
        const roleConf = config.roles[role];
        
        if (roleConf && roleConf.enabled) {
          name.style.color = roleConf.nameColor;
        } else if (config.overrideNameColor) {
          name.style.color = config.nickColor;
        } else {
          name.style.color = name.getAttribute('data-original-color') || '#FF85A2';
        }
      });

      const badges = document.querySelectorAll('.sim-msg-badges');
      badges.forEach(badgeList => {
        badgeList.style.display = config.showBadges ? 'flex' : 'none';
      });

      const headers = document.querySelectorAll('.sim-msg-header');
      headers.forEach(hdr => {
        if (hdr.getAttribute('data-alert-header') === 'true') {
          hdr.style.display = 'none';
          return;
        }

        const badgesElem = hdr.querySelector('.sim-msg-badges');
        const hasVisibleBadges = config.showBadges && badgesElem && badgesElem.innerHTML.trim() !== '';
        const hasHeaderContent = hasVisibleBadges || config.showUsername;

        if (!hasHeaderContent) {
          hdr.style.display = 'none';
          return;
        }

        hdr.style.display = 'flex';
        if (config.textAlignment === 'left') {
          hdr.style.justifyContent = 'flex-start';
        } else if (config.textAlignment === 'right') {
          hdr.style.justifyContent = 'flex-end';
        } else {
          hdr.style.justifyContent = 'center';
        }

        if (config.enableSeparator) {
          hdr.style.borderBottom = `${config.separatorThickness}px ${config.separatorStyle} ${config.separatorColor}`;
          hdr.style.paddingBottom = '6px';
          hdr.style.marginBottom = '8px';
          hdr.style.width = '100%';
        } else {
          hdr.style.borderBottom = 'none';
          hdr.style.paddingBottom = '0px';
          hdr.style.marginBottom = '4px';
          hdr.style.width = '100%';
        }
      });

      const rows = document.querySelectorAll('.sim-msg-row');
      rows.forEach(row => {
        row.style.marginBottom = `${config.bubbleSpacing}px`;
        row.classList.remove('align-left', 'align-center', 'align-right');
        row.classList.add(`align-${config.textAlignment}`);

        if (config.textAlignment === 'left') {
          row.style.alignItems = 'flex-start';
          row.style.alignSelf = 'flex-start';
        } else if (config.textAlignment === 'right') {
          row.style.alignItems = 'flex-end';
          row.style.alignSelf = 'flex-end';
        } else {
          row.style.alignItems = 'center';
          row.style.alignSelf = 'center';
        }

        if (config.uniformWidth) {
          row.style.width = '100%';
          row.style.maxWidth = '100%';
        } else {
          row.style.width = 'auto';
          row.style.maxWidth = '90%';
        }

        if (!config.animateBounce) {
          row.style.animation = 'none';
          row.style.opacity = '1';
        } else {
          if (config.messageAnimation === 'fade-up') {
            row.style.animation = 'fadeUpEnter 0.35s ease forwards';
          } else if (config.messageAnimation === 'fade-down') {
            row.style.animation = 'fadeDownEnter 0.35s ease forwards';
          } else if (config.messageAnimation === 'slide-right') {
            row.style.animation = 'slideRightEnter 0.35s ease forwards';
          } else if (config.messageAnimation === 'slide-left') {
            row.style.animation = 'slideLeftEnter 0.35s ease forwards';
          } else {
            row.style.animation = 'messageEnter 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards';
          }
        }
      });

      const liveChatViewport = document.getElementById('live-chat-viewport');
      if (liveChatViewport) {
        liveChatViewport.style.justifyContent = config.flowDirection;
      }
    }

    // Simulate randomized users and roles on one click
    function simulateRandomMessage() {
      const randomUsers = ['kawaii_bunny', 'cozy_bear', 'boba_cat', 'marshmallow_fox', 'pixel_peachy', 'mochi_panda', 'milky_way', 'sakura_bloom', 'chibi_neko', 'starry_sky'];
      const randomMessages = [
        'This bubble chat supports beautiful *italics* and **bold easter eggs**! 🌸',
        'We can also do ***bold & italics combined*** and ~~strikethrough~~ style. ✨',
        'Wrap words in brackets like [Subscriber Hype!] to highlight them in color! 💖',
        'This matches my cute stream vibe perfectly! [Kawaii Streamer] ☁️',
        'Community gift sub alerts trigger cleanly right into chat bubbles! 🎁',
        'Oh my gosh! I love custom [Chat Elements Capitalization]! 🧸🍡',
        'Everything is translated cleanly into StreamElements code! 🎈',
        'Try typing standard *markdown* or [brackets] yourself below! 🎨'
      ];
      const randomRoles = ['broadcaster', 'leadModerator', 'moderator', 'vip', 'artist', 'chatbot', 'subscriber', 'founder', 'normal'];

      const randomUser = randomUsers[Math.floor(Math.random() * randomUsers.length)];
      const randomMsg = randomMessages[Math.floor(Math.random() * randomMessages.length)];
      const randomRole = randomRoles[Math.floor(Math.random() * randomRoles.length)];

      document.getElementById('sim-user-input').value = randomUser;
      document.getElementById('sim-role-input').value = randomRole;
      document.getElementById('sim-text-input').value = randomMsg;

      triggerSimulatedMessage();
    }

    // Trigger simulation of a new chat message
    function triggerSimulatedMessage() {
      const user = document.getElementById('sim-user-input').value.trim() || 'StreamerName';
      const text = document.getElementById('sim-text-input').value.trim() || 'Oh my gosh! This custom bubble chat widget is incredibly adorable! 🎀🍡';
      const role = document.getElementById('sim-role-input').value;

      if (config.hideCommands && text.trim().startsWith('!')) {
        showToast('Blocked! Message starts with a command (!). 🛡️');
        return;
      }

      if (config.ignoredUsers) {
        const ignoredList = config.ignoredUsers.split(',').map(u => u.trim().toLowerCase());
        if (ignoredList.includes(user.toLowerCase())) {
          showToast(`Blocked! Username "${user}" is on the ignored list. 🛡️`);
          return;
        }
      }

      const colorMap = {
        broadcaster: '#ff6185',
        leadModerator: '#926eff',
        moderator: '#2ecc71',
        vip: '#e056fd',
        artist: '#f39c12',
        chatbot: '#3498db',
        subscriber: '#ff85a2',
        founder: '#d35400',
        normal: '#3498db'
      };
      
      appendMessageToSimulator(user, colorMap[role], role, text, true);
    }

    // Append simulated message block dynamically
    function appendMessageToSimulator(user, displayColor, role, text, scroll = true) {
      const container = document.getElementById('live-chat-viewport');
      const simId = `sim-msg-${simulationCount++}`;

      const row = document.createElement('div');
      row.className = `sim-msg-row align-${config.textAlignment}`;
      row.id = simId;

      let badgesHtml = '';
      const roleConf = config.roles[role];
      if (roleConf && roleConf.enabled) {
        badgesHtml += `<span class="role-badge-preview" style="background-color: ${roleConf.fillColor}; color: ${roleConf.iconColor}; font-size: 10px; padding: 1px 5px; border-radius: 4px; font-weight: bold; margin-right: 4px;">${roleConf.icon}</span>`;
      }

      const highlightColor = (roleConf && roleConf.enabled) ? roleConf.nameColor : (config.overrideNameColor ? config.nickColor : displayColor);
      const parsedHTMLText = parseMarkdown(text, highlightColor);

      row.innerHTML = `
        <div class="sim-msg-bubble">
          <div class="sim-msg-header">
            <span class="sim-msg-badges">${badgesHtml}</span>
            <span class="sim-msg-username" data-sim-role="${role}" data-original-color="${displayColor}">${user}</span>
          </div>
          <div class="sim-msg-text">${parsedHTMLText}</div>
        </div>
      `;

      container.appendChild(row);

      const maxRows = config.chatLimit;
      const allRows = container.getElementsByClassName('sim-msg-row');
      if (allRows.length > maxRows) {
        container.removeChild(allRows[0]);
      }

      if (config.hideAfter > 0) {
        const currentSecs = config.hideAfter;
        setTimeout(() => {
          row.classList.add('fading-out');
          setTimeout(() => {
            if (row.parentNode) row.remove();
          }, 350);
        }, currentSecs * 1000);
      }

      applyLiveStylesToSimulator();

      if (scroll) {
        container.scrollTop = container.scrollHeight;
      }
    }

    // Trigger simulation of Twitch alerts (Follow, Sub, Community Gift Sub, Donation, Cheer, Raid)
    function triggerSimulatedAlert(type) {
      if (!config.enableAlerts) {
        showToast('Twitch alerts are currently disabled! Turn on "Enable Twitch Alerts Overlay" in Behaviors tab. 🚨');
        return;
      }

      const user = document.getElementById('sim-user-input').value.trim() || 'StreamerName';
      const text = document.getElementById('sim-text-input').value.trim();

      const container = document.getElementById('live-chat-viewport');
      const simId = `sim-msg-${simulationCount++}`;

      const row = document.createElement('div');
      row.className = `sim-msg-row sim-msg-alert align-${config.textAlignment}`;
      row.id = simId;
      row.setAttribute('data-alert-type', type);

      const alertConf = config.alerts[type] || config.alerts['communityGift'] || config.alerts['subscriber'];
      let alertText = "";
      let showUserMsg = false;

      if (type === 'follower') {
        alertText = `💜 <strong>${user}</strong> is now following!`;
      } else if (type === 'subscriber') {
        alertText = `💖 <strong>${user}</strong> has subscribed for 3 months!`;
        if (config.showSubMessage && text) {
          showUserMsg = true;
        }
      } else if (type === 'communityGift') {
        // Generic cute community gift sub / gifted sub alert message
        const sampleCount = 5;
        alertText = `🎁 <strong>${user}</strong> gifted ${sampleCount} community subs to the channel!`;
        if (config.showSubMessage && text) {
          showUserMsg = true;
        }
      } else if (type === 'donation') {
        alertText = `💵 <strong>${user}</strong> tipped $10.00!`;
        if (config.showTipMessage && text) {
          showUserMsg = true;
        }
      } else if (type === 'cheer') {
        alertText = `💎 <strong>${user}</strong> cheered 100 bits!`;
        if (config.showCheerMessage && text) {
          showUserMsg = true;
        }
      } else if (type === 'raid') {
        alertText = `⚔️ <strong>${user}</strong> is raiding with 15 raiders!`;
      }

      let finalContentHtml = alertText;
      if (showUserMsg && text) {
        const parsedHTMLText = parseMarkdown(text, alertConf.msgColor);
        finalContentHtml += `<div class="tokichat-alert-user-msg" style="margin-top: 6px; padding: 4px 0 0 0; border-top: 1px dashed ${alertConf.msgColor}44; font-style: italic; font-size: 0.9em; opacity: 0.95;">${parsedHTMLText}</div>`;
      }

      // Headers left empty (name embedded directly in message body)
      row.innerHTML = `
        <div class="sim-msg-bubble">
          <div class="sim-msg-header" data-alert-header="true" style="display: none;">
            <span class="sim-msg-badges"></span>
            <span class="sim-msg-username"></span>
          </div>
          <div class="sim-msg-text">${finalContentHtml}</div>
        </div>
      `;

      container.appendChild(row);

      const maxRows = config.chatLimit;
      const allRows = container.getElementsByClassName('sim-msg-row');
      if (allRows.length > maxRows) {
        container.removeChild(allRows[0]);
      }

      if (config.hideAfter > 0) {
        const currentSecs = config.hideAfter;
        setTimeout(() => {
          row.classList.add('fading-out');
          setTimeout(() => {
            if (row.parentNode) row.remove();
          }, 350);
        }, currentSecs * 1000);
      }

      applyLiveStylesToSimulator();
      container.scrollTop = container.scrollHeight;
    }

    // Reset layout backdrop options
    function changeBackdrop(type) {
      const v = document.getElementById('canvas-viewport');
      v.className = '';
      
      document.getElementById('btn-bg-checkerboard').classList.remove('active');
      document.getElementById('btn-bg-greenscreen').classList.remove('active');
      document.getElementById('btn-bg-softpink').classList.remove('active');

      if (type === 'checkerboard') {
        v.classList.add('bg-checkerboard');
        document.getElementById('btn-bg-checkerboard').classList.add('active');
      } else if (type === 'greenscreen') {
        v.classList.add('bg-greenscreen');
        document.getElementById('btn-bg-greenscreen').classList.add('active');
      } else if (type === 'softpink') {
        v.classList.add('bg-softpink');
        document.getElementById('btn-bg-softpink').classList.add('active');
      }
    }

    // Clear simulator chat contents
    function clearSimulatorChat() {
      document.getElementById('live-chat-viewport').innerHTML = '';
      showToast('Simulator chat wiped clean! 🧹');
    }

    // Reset design parameters back to default
    function resetToDefaults() {
      const fresh = JSON.parse(JSON.stringify(defaultConfigSnapshot));
      Object.assign(config, fresh);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {}
      loadRolesPanel();
      syncUIControls();
      updateSettings();
      loadInitialSimulation();
      showToast('Design parameters reset to rounded style! 🧁');
    }

    // Notification helper
    function showToast(msg) {
      const toast = document.getElementById('toast');
      toast.textContent = msg;
      toast.classList.add('active');
      setTimeout(() => {
        toast.classList.remove('active');
      }, 2500);
    }

    // Switch between exported code tabs
    function switchCodeTab(tab) {
      activeCodeTab = tab;
      document.querySelectorAll('.code-tab-btn').forEach(btn => {
        btn.classList.remove('active');
      });
      document.querySelector(`[data-code-tab="${tab}"]`).classList.add('active');
      updateGeneratedCodeBlocks();
    }

    // Copy selected code tab content to clipboard
    function copyCurrentCode() {
      const viewer = document.getElementById('code-block-viewer');
      viewer.select();
      viewer.setSelectionRange(0, 99999);
      
      try {
        navigator.clipboard.writeText(viewer.value);
        
        const copyBtn = document.getElementById('btn-copy-code');
        copyBtn.textContent = '✓ Copied! 🌸';
        copyBtn.classList.add('copied-badge');
        setTimeout(() => {
          copyBtn.textContent = '📋 Copy Code';
          copyBtn.classList.remove('copied-badge');
        }, 2000);
        showToast('Successfully copied code block! 💖');
      } catch (err) {
        showToast('Could not copy code automatically. Please copy manually.');
      }
    }

    // Generate clean StreamElements Custom Widget code blocks dynamically
    function updateGeneratedCodeBlocks() {
      const viewer = document.getElementById('code-block-viewer');
      
      const htmlCode = `<!-- StreamElements Custom Twitch Chat Widget -->
<!-- Generated via TokiChat Beautiful Overlay Builder 🌸 -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.6.0/jquery.min.js"><\/script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link id="tokichat-font-link" href="" rel="stylesheet">

<div class="tokichat-container" id="tokichat-container">
  <!-- Live dynamic messages and alerts append here inside StreamElements -->
</div>`;

      const cssCode = `/* StreamElements Custom Twitch Chat Styling */
/* Generated via TokiChat Beautiful Overlay Builder 🌸 */
@import url('https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css');

* {
  box-sizing: border-box;
}

html, body {
  background: transparent;
  overflow: hidden;
  height: 100%;
  width: 100%;
  margin: 0;
  padding: 0;
}

.tokichat-container {
  display: flex;
  flex-direction: column;
  justify-content: {{flowDirection}};
  height: 100%;
  width: 100%;
  padding: 16px;
  overflow: hidden;
}

/* Outer layout of each chat and alert item (consistent vertical spacing) */
.tokichat-row {
  display: flex;
  flex-direction: column;
  margin-bottom: {{bubbleSpacing}}px;
  max-width: 90%;
}

.tokichat-row.anim-bounce {
  animation: bounceInCute 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
}

.tokichat-row.anim-fade-up {
  animation: fadeUpEnter 0.35s ease forwards;
}

.tokichat-row.anim-fade-down {
  animation: fadeDownEnter 0.35s ease forwards;
}

.tokichat-row.anim-slide-right {
  animation: slideRightEnter 0.35s ease forwards;
}

.tokichat-row.anim-slide-left {
  animation: slideLeftEnter 0.35s ease forwards;
}

@keyframes fadeUpEnter {
  0% { opacity: 0; transform: translateY(24px); }
  100% { opacity: 1; transform: translateY(0); }
}

@keyframes fadeDownEnter {
  0% { opacity: 0; transform: translateY(-24px); }
  100% { opacity: 1; transform: translateY(0); }
}

@keyframes slideRightEnter {
  0% { opacity: 0; transform: translateX(-40px); }
  100% { opacity: 1; transform: translateX(0); }
}

@keyframes slideLeftEnter {
  0% { opacity: 0; transform: translateX(40px); }
  100% { opacity: 1; transform: translateX(0); }
}

.tokichat-row.align-left {
  align-items: flex-start;
  align-self: flex-start;
}

.tokichat-row.align-center {
  align-items: center;
  align-self: center;
}

.tokichat-row.align-right {
  align-items: flex-end;
  align-self: flex-end;
}

.tokichat-row.uniform-width {
  width: 100%;
  max-width: 100%;
}

.tokichat-bubble {
  background-color: {{bubbleBgColor}};
  border: {{bubbleBorderWidth}}px solid {{bubbleBorderColor}};
  border-radius: {{bubbleBorderRadius}}px;
  padding: {{bubblePadding}}px;
  position: relative;
  display: inline-block;
  word-wrap: break-word;
  word-break: break-word;
  box-shadow: var(--tokichat-box-shadow, none);
  filter: var(--tokichat-drop-shadow, none);
  text-align: {{textAlignment}};
  will-change: transform, opacity;
  transform: rotate({{bubbleRotation}}deg);
  /* Anchors rotation to alignment edge so chat & alert bubbles share identical pixel clearance */
  transform-origin: left center;
}

.tokichat-row.align-left .tokichat-bubble {
  transform-origin: left center;
}

.tokichat-row.align-center .tokichat-bubble {
  transform-origin: center center;
}

.tokichat-row.align-right .tokichat-bubble {
  transform-origin: right center;
}

.tokichat-row.uniform-width .tokichat-bubble {
  width: {{bubbleWidthPct}}%;
  max-width: 100%;
}

/* Chat speech bubble tail left */
.tokichat-bubble.has-tail-left::after {
  content: '';
  position: absolute;
  left: 24px;
  bottom: calc(-7px - ({{bubbleBorderWidth}}px / 2));
  width: 14px;
  height: 14px;
  background-color: inherit;
  border-right: {{bubbleBorderWidth}}px solid {{bubbleBorderColor}};
  border-bottom: {{bubbleBorderWidth}}px solid {{bubbleBorderColor}};
  transform: rotate(45deg);
  border-bottom-right-radius: 4px;
  z-index: 2;
}

/* Chat speech bubble tail right */
.tokichat-bubble.has-tail-right::after {
  content: '';
  position: absolute;
  right: 24px;
  bottom: calc(-7px - ({{bubbleBorderWidth}}px / 2));
  width: 14px;
  height: 14px;
  background-color: inherit;
  border-right: {{bubbleBorderWidth}}px solid {{bubbleBorderColor}};
  border-bottom: {{bubbleBorderWidth}}px solid {{bubbleBorderColor}};
  transform: rotate(45deg);
  border-bottom-right-radius: 4px;
  z-index: 2;
}

/* Chat speech bubble tail center */
.tokichat-bubble.has-tail-center::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: calc(-7px - ({{bubbleBorderWidth}}px / 2));
  width: 14px;
  height: 14px;
  background-color: inherit;
  border-right: {{bubbleBorderWidth}}px solid {{bubbleBorderColor}};
  border-bottom: {{bubbleBorderWidth}}px solid {{bubbleBorderColor}};
  transform: translateX(-50%) rotate(45deg);
  border-bottom-right-radius: 4px;
  z-index: 2;
}

.tokichat-header {
  display: flex;
  align-items: center;
  margin-bottom: 4px;
  width: 100%;
}

.tokichat-row.has-separator .tokichat-header {
  border-bottom: {{separatorThickness}}px {{separatorStyle}} {{separatorColor}};
  padding-bottom: 6px;
  margin-bottom: 8px;
  width: 100%;
}

.tokichat-row.align-left .tokichat-header { justify-content: flex-start; }
.tokichat-row.align-center .tokichat-header { justify-content: center; }
.tokichat-row.align-right .tokichat-header { justify-content: flex-end; }

.tokichat-badges {
  display: flex;
  align-items: center;
  margin-right: 6px;
  gap: 3px;
}

/* Stripped role custom badges */
.tokichat-role-badge {
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 4px;
  font-weight: bold;
  margin-right: 4px;
  display: inline-block;
  line-height: 1.4;
}

.tokichat-username {
  font-family: '{{usernameFontFamily}}', sans-serif;
  font-weight: 700;
  font-size: {{usernameFontSize}}px;
}

.tokichat-text {
  font-family: '{{messageFontFamily}}', sans-serif;
  font-size: {{messageFontSize}}px;
  color: {{msgColor}};
  line-height: 1.4;
  word-wrap: break-word;
  text-transform: {{messageTransform}};
}

.tokichat-emote {
  vertical-align: middle;
  height: 1.25em;
  margin: -0.15em 2px 0 2px;
}

/* Alert bubble custom message text styling */
.tokichat-alert-user-msg {
  font-style: italic;
  font-size: 0.9em;
  opacity: 0.95;
  margin-top: 6px;
  padding: 4px 0 0 0;
  border-top: 1px dashed currentColor;
}

@keyframes bounceInCute {
  0% {
    opacity: 0;
    transform: translateY(20px) scale(0.85);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.tokichat-row.fade-out {
  animation: bounceOutCute 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
}

@keyframes bounceOutCute {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(0.8) translateY(-20px);
  }
}`;

      const jsCode = `/* StreamElements Custom Twitch Chat Event Handler */
/* Generated via TokiChat Beautiful Overlay Builder 🌸 */
let fieldData = {};
let messageCount = 0;
let testSimulationInterval = null;

// Dynamic mapped customized role styling configs
const customRoles = {
  broadcaster: { enabled: '{{broadcaster_enabled}}' === 'yes', icon: '{{broadcaster_icon}}', fillColor: '{{broadcaster_fillColor}}', iconColor: '{{broadcaster_iconColor}}', nameColor: '{{broadcaster_nameColor}}' },
  leadModerator: { enabled: '{{leadModerator_enabled}}' === 'yes', icon: '{{leadModerator_icon}}', fillColor: '{{leadModerator_fillColor}}', iconColor: '{{leadModerator_iconColor}}', nameColor: '{{leadModerator_nameColor}}' },
  moderator: { enabled: '{{moderator_enabled}}' === 'yes', icon: '{{moderator_icon}}', fillColor: '{{moderator_fillColor}}', iconColor: '{{moderator_iconColor}}', nameColor: '{{moderator_nameColor}}' },
  vip: { enabled: '{{vip_enabled}}' === 'yes', icon: '{{vip_icon}}', fillColor: '{{vip_fillColor}}', iconColor: '{{vip_iconColor}}', nameColor: '{{vip_nameColor}}' },
  artist: { enabled: '{{artist_enabled}}' === 'yes', icon: '{{artist_icon}}', fillColor: '{{artist_fillColor}}', iconColor: '{{artist_iconColor}}', nameColor: '{{artist_nameColor}}' },
  chatbot: { enabled: '{{chatbot_enabled}}' === 'yes', icon: '{{chatbot_icon}}', fillColor: '{{chatbot_fillColor}}', iconColor: '{{chatbot_iconColor}}', nameColor: '{{chatbot_nameColor}}' },
  subscriber: { enabled: '{{subscriber_enabled}}' === 'yes', icon: '{{subscriber_icon}}', fillColor: '{{subscriber_fillColor}}', iconColor: '{{subscriber_iconColor}}', nameColor: '{{subscriber_nameColor}}' },
  founder: { enabled: '{{founder_enabled}}' === 'yes', icon: '{{founder_icon}}', fillColor: '{{founder_fillColor}}', iconColor: '{{founder_iconColor}}', nameColor: '{{founder_nameColor}}' },
  normal: { enabled: '{{normal_enabled}}' === 'yes', icon: '{{normal_icon}}', fillColor: '{{normal_fillColor}}', iconColor: '{{normal_iconColor}}', nameColor: '{{normal_nameColor}}' }
};

// Custom Alerts configuration mapped cleanly to StreamElements (including Community Gift Sub)
const customAlerts = {
  follower: { bgColor: '{{alert_follower_bgColor}}', msgColor: '{{alert_follower_msgColor}}' },
  subscriber: { bgColor: '{{alert_subscriber_bgColor}}', msgColor: '{{alert_subscriber_msgColor}}' },
  communityGift: { bgColor: '{{alert_communityGift_bgColor}}', msgColor: '{{alert_communityGift_msgColor}}' },
  tip: { bgColor: '{{alert_tip_bgColor}}', msgColor: '{{alert_tip_msgColor}}' },
  cheer: { bgColor: '{{alert_cheer_bgColor}}', msgColor: '{{alert_cheer_msgColor}}' },
  raid: { bgColor: '{{alert_raid_bgColor}}', msgColor: '{{alert_raid_msgColor}}' }
};

// Apply bubble shadow & intensity variables to root for OBS Browser Source compatibility
function applyBubbleShadowVars() {
  const root = document.documentElement;
  const rawShadow = fieldData.enableShadow !== undefined ? String(fieldData.enableShadow).toLowerCase() : '${config.enableShadow ? 'yes' : 'no'}';
  const isShadowOn = (rawShadow === 'yes' || rawShadow === 'true' || rawShadow === '1');

  const parsedIntensity = parseInt(fieldData.shadowIntensity, 10);
  const intensity = !isNaN(parsedIntensity) ? parsedIntensity : ${config.shadowIntensity};
  const ratio = Math.max(0, Math.min(100, intensity)) / 100;

  if (isShadowOn && ratio > 0) {
    const offsetY = Math.round(3 + ratio * 7);
    const blur = Math.round(6 + ratio * 18);
    const spread = Math.round(ratio * 2);
    const alpha = (0.12 + ratio * 0.48).toFixed(2);

    const dropY = Math.round(3 + ratio * 6);
    const dropBlur = Math.round(4 + ratio * 12);
    const dropAlpha = (0.15 + ratio * 0.45).toFixed(2);

    root.style.setProperty('--tokichat-box-shadow', \`0 \${offsetY}px \${blur}px \${spread}px rgba(45, 16, 0, \${alpha})\`);
    root.style.setProperty('--tokichat-drop-shadow', \`drop-shadow(0 \${dropY}px \${dropBlur}px rgba(45, 16, 0, \${dropAlpha}))\`);
  } else {
    root.style.setProperty('--tokichat-box-shadow', 'none');
    root.style.setProperty('--tokichat-drop-shadow', 'none');
  }
}

// Cute Markdown Parser for StreamElements Event received messages
function parseMarkdown(text, highlightColor) {
  if (!text) return "";
  const tokens = text.split(/(<[^>]+>)/g);
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i] && !tokens[i].startsWith('<')) {
      let html = tokens[i];
      
      html = html.replace(/\\*\\*\\*([^\\*]+)\\*\\*\\*/g, '<strong><em>$1</em></strong>');
      html = html.replace(/___([^_]+)___/g, '<strong><em>$1</em></strong>');
      html = html.replace(/\\*\\*([^\\*]+)\\*\\*\\*/g, '<strong>$1</strong>');
      html = html.replace(/__([^_]+)__/g, '<strong>$1</strong>');
      html = html.replace(/\\*([^\\*]+)\\*/g, '<em>$1</em>');
      html = html.replace(/_([^_]+)_/g, '<em>$1</em>');
      html = html.replace(/~~([^~]+)~~/g, '<del>$1</del>');
      html = html.replace(/\\[([^\\]]+)\\]/g, \`<span style="color: \${highlightColor}; background-color: \${highlightColor}18; font-weight: 700; padding: 2px 6px; border-radius: 4px; border: 1px dashed \${highlightColor};"><span style="color: \${highlightColor}">\${'$1'}</span></span>\`);
      
      tokens[i] = html;
    }
  }
  return tokens.join('');
}

window.addEventListener('onWidgetLoad', function (obj) {
  fieldData = (obj && obj.detail && obj.detail.fieldData) ? obj.detail.fieldData : {};
  
  applyBubbleShadowVars();

  // Dynamically load chosen Google Fonts so they show correctly in StreamElements
  const font1 = fieldData.usernameFontFamily || 'Fredoka';
  const font2 = fieldData.messageFontFamily || 'Fredoka';
  const uniqueFamilies = Array.from(new Set([font1, font2]));
  const fontUrl = 'https://fonts.googleapis.com/css2?' + uniqueFamilies.map(f => 'family=' + f.replace(/ /g, '+') + ':wght@400;700').join('&') + '&display=swap';
  
  const linkElem = document.getElementById('tokichat-font-link');
  if (linkElem) {
    linkElem.href = fontUrl;
  }
  
  const enableSim = fieldData.enableTestSimulation || 'yes';
  if (enableSim === 'yes') {
    startTestSimulation();
  } else {
    if (testSimulationInterval) clearInterval(testSimulationInterval);
  }
});

// StreamElements Event Dispatcher
window.addEventListener('onEventReceived', function (obj) {
  const listener = obj.detail.listener;
  const event = obj.detail.event;
  
  if (listener === 'message') {
    addMessage(event);
  } else if (listener === 'delete-message') {
    deleteMessage(event.msgId);
  } else if (listener === 'delete-messages') {
    deleteMessagesOfUser(event.userId);
  } else {
    // Check if Twitch Alerts are enabled
    const enableAlerts = fieldData.enableAlerts || 'yes';
    if (enableAlerts === 'yes') {
      if (listener === 'follower-latest') {
        addAlert('follower', event);
      } else if (listener === 'subscriber-latest') {
        const isCommunity = event.isCommunityGift || event.bulkGifted || event.subgifted || event.gifted ||
                            (event.data && (event.data.isCommunityGift || event.data.bulkGifted || event.data.subgifted || event.data.gifted)) ||
                            (event.subType === 'custom') ||
                            (event.sender && event.sender !== (event.name || event.displayName));
        if (isCommunity) {
          addAlert('communityGift', event);
        } else {
          addAlert('subscriber', event);
        }
      } else if (listener === 'community-sub-latest' || listener === 'subgifted' || listener === 'subgift-latest' || listener === 'subbomb-latest') {
        addAlert('communityGift', event);
      } else if (listener === 'cheer-latest') {
        addAlert('cheer', event);
      } else if (listener === 'tip-latest') {
        addAlert('tip', event);
      } else if (listener === 'raid-latest') {
        addAlert('raid', event);
      }
    }
  }
});

// Mock simulation engine for testing inside the StreamElements editor preview
function startTestSimulation() {
  if (testSimulationInterval) clearInterval(testSimulationInterval);
  
  const mockMessages = [
    { displayName: 'StreamerName', role: 'broadcaster', text: 'Welcome! Wrap text in brackets like [Subscriber Goal] to highlight!' },
    { displayName: 'kawaii_coder', role: 'normal', text: 'This widget supports fully parsed *markdown* and **bold custom** text!' },
    { displayName: 'starry_fox', role: 'vip', text: 'All styles are completely generated inside ***SE Tabs***!' }
  ];
  
  let index = 0;
  
  const triggerTick = () => {
    const item = mockMessages[index % mockMessages.length];
    const mockEvent = {
      msgId: 'mock-msg-' + Math.random(),
      userId: 'mock-user-' + index,
      displayName: item.displayName,
      displayColor: '#FF85A2',
      text: item.text,
      badges: [],
      emotes: [],
      role: item.role
    };
    addMessage(mockEvent);
    index++;
  };
  
  triggerTick();
  testSimulationInterval = setInterval(triggerTick, 4500);
}

function addMessage(event) {
  const container = document.getElementById('tokichat-container');
  if (!container) return;
  
  const data = event.data ? event.data : event;
  
  // Filter ignored users
  const ignoredUsersStr = fieldData.ignoredUsers || '${config.ignoredUsers}';
  if (ignoredUsersStr) {
    const ignoredArray = ignoredUsersStr.split(',').map(u => u.trim().toLowerCase());
    const eventName = (data.username || data.displayName || "").toLowerCase();
    const eventDisplay = (data.displayName || "").toLowerCase();
    if (ignoredArray.includes(eventName) || ignoredArray.includes(eventDisplay)) {
      return;
    }
  }

  // Filter messages starting with !
  const hideCommands = fieldData.hideCommands || 'yes';
  if (hideCommands === 'yes' && data.text.trim().startsWith('!')) {
    return;
  }

  const row = document.createElement('div');
  const textAlignment = fieldData.textAlignment || 'left';
  row.className = 'tokichat-row align-' + textAlignment;
  row.setAttribute('data-msgid', data.msgId);
  row.setAttribute('data-userid', data.userId);
  
  const uniformWidth = fieldData.uniformWidth || 'no';
  if (uniformWidth === 'yes') {
    row.classList.add('uniform-width');
  }

  const entranceAnim = fieldData.messageAnimation || 'bounce';
  row.classList.add('anim-' + entranceAnim);
  
  // Replace twitch emotes
  let messageText = data.text;
  if (data.emotes && data.emotes.length > 0) {
    const sortedEmotes = data.emotes.sort((a, b) => b.start - a.start);
    sortedEmotes.forEach(emote => {
      const imgTag = \`<img src="\${emote.urls['1'] || emote.urls['2']}" class="tokichat-emote" alt="\${messageText.substring(emote.start, emote.end + 1)}">\`;
      messageText = messageText.substring(0, emote.start) + imgTag + messageText.substring(emote.end + 1);
    });
  }
  
  let activeRole = 'normal';
  if (data.role) {
    activeRole = data.role;
  } else if (data.badges && data.badges.length > 0) {
    data.badges.forEach(badge => {
      if (badge.type === 'broadcaster') activeRole = 'broadcaster';
      else if ((badge.type === 'moderator' || badge.type === 'mod') && activeRole !== 'broadcaster') activeRole = 'moderator';
      else if ((badge.type === 'vip' || badge.type === 'business_manager' || badge.type === 'editor') && activeRole !== 'broadcaster' && activeRole !== 'moderator') activeRole = 'vip';
      else if ((badge.type === 'subscriber' || badge.type === 'sub') && activeRole === 'normal') activeRole = 'subscriber';
      else if (badge.type === 'founder' && activeRole === 'normal') activeRole = 'founder';
      else if ((badge.type === 'artist' || badge.type === 'artist-badge') && activeRole === 'normal') activeRole = 'artist';
    });
  }
  
  const roleConf = customRoles[activeRole] || customRoles['normal'];
  
  const showBadges = fieldData.showBadges || 'yes';
  const showUsername = fieldData.showUsername || 'yes';
  let badgesHtml = '';
  if (showBadges === 'yes') {
    if (roleConf && roleConf.enabled) {
      badgesHtml = \`<span class="tokichat-role-badge" style="background-color: \${roleConf.fillColor}; color: \${roleConf.iconColor}">\${roleConf.icon}</span>\`;
    }
  }
  
  let nameColor = roleConf.nameColor || data.displayColor || fieldData.nickColor || '#FF85A2';
  
  let tailClass = '';
  const enableTail = fieldData.enableTail || 'yes';
  if (enableTail === 'yes') {
    if (textAlignment === 'left') {
      tailClass = 'has-tail-left';
    } else if (textAlignment === 'right') {
      tailClass = 'has-tail-right';
    } else if (textAlignment === 'center') {
      tailClass = 'has-tail-center';
    }
  }

  const enableSeparator = fieldData.enableSeparator || 'no';
  if (enableSeparator === 'yes') {
    row.classList.add('has-separator');
  }

  const hasHeader = badgesHtml !== '' || showUsername === 'yes';
  const headerHtml = hasHeader ? \`
      <div class="tokichat-header">
        \${badgesHtml ? \`<span class="tokichat-badges">\${badgesHtml}</span>\` : ''}
        \${showUsername === 'yes' ? \`<span class="tokichat-username" style="color: \${nameColor}">\${data.displayName}</span>\` : ''}
      </div>\` : '';
  
  const parsedHTMLText = parseMarkdown(messageText, nameColor);

  row.innerHTML = \`
    <div class="tokichat-bubble \${tailClass}">
      \${headerHtml}
      <div class="tokichat-text">\${parsedHTMLText}</div>
    </div>
  \`;
  
  container.appendChild(row);
  messageCount++;
  
  const limit = fieldData.chatLimit || 10;
  const rows = container.getElementsByClassName('tokichat-row');
  if (rows.length > limit) {
    container.removeChild(rows[0]);
  }
  
  container.scrollTop = container.scrollHeight;
  
  const hideSecs = fieldData.hideAfter !== undefined ? parseInt(fieldData.hideAfter) : 0;
  if (hideSecs > 0) {
    setTimeout(() => {
      row.classList.add('fade-out');
      setTimeout(() => {
        if (row.parentNode) {
          row.parentNode.removeChild(row);
        }
      }, 400);
    }, hideSecs * 1000);
  }
}

// StreamElements Alerts rendering logic (with Community Gift Sub)
function addAlert(type, event) {
  const container = document.getElementById('tokichat-container');
  if (!container) return;
  
  const data = event.data ? event.data : event;
  const username = data.sender || data.name || data.displayName || "Someone";
  
  let alertText = "";
  let showUserMsg = false;
  let userMsgText = "";
  
  if (type === 'follower') {
    alertText = \`🌸 <strong>\${username}</strong> is now following!\`;
  } else if (type === 'subscriber') {
    const amount = data.amount || 1;
    alertText = \`💖 <strong>\${username}</strong> has subscribed for \${amount} month\${amount > 1 ? 's' : ''}!\`;
    const showSubMsgField = fieldData.showSubMessage || 'yes';
    if (showSubMsgField === 'yes' && data.message) {
      showUserMsg = true;
      userMsgText = data.message;
    }
  } else if (type === 'communityGift') {
    const count = data.amount || data.count || 1;
    const subWord = count > 1 ? \`\${count} community subs\` : 'a community sub';
    alertText = \`🎁 <strong>\${username}</strong> gifted \${subWord} to the channel!\`;
    const showSubMsgField = fieldData.showSubMessage || 'yes';
    if (showSubMsgField === 'yes' && data.message) {
      showUserMsg = true;
      userMsgText = data.message;
    }
  } else if (type === 'tip') {
    const amount = data.amount || 0;
    const formattedAmount = (typeof amount === 'number') ? '$' + amount.toFixed(2) : amount;
    alertText = \`💵 <strong>\${username}</strong> tipped \${formattedAmount}!\`;
    const showTipMsgField = fieldData.showTipMessage || 'yes';
    if (showTipMsgField === 'yes' && data.message) {
      showUserMsg = true;
      userMsgText = data.message;
    }
  } else if (type === 'cheer') {
    const amount = data.amount || 0;
    alertText = \`💎 <strong>\${username}</strong> cheered \${amount} bits!\`;
    const showCheerMsgField = fieldData.showCheerMessage || 'yes';
    if (showCheerMsgField === 'yes' && data.message) {
      showUserMsg = true;
      userMsgText = data.message;
    }
  } else if (type === 'raid') {
    const amount = data.amount || 2;
    alertText = \`⚔️ <strong>\${username}</strong> is raiding with \${amount} raiders!\`;
  }
  
  const row = document.createElement('div');
  const textAlignment = fieldData.textAlignment || 'left';
  row.className = 'tokichat-row tokichat-row-alert align-' + textAlignment;
  
  const uniformWidth = fieldData.uniformWidth || 'no';
  if (uniformWidth === 'yes') {
    row.classList.add('uniform-width');
  }
  
  const entranceAnim = fieldData.messageAnimation || 'bounce';
  row.classList.add('anim-' + entranceAnim);
  
  let tailClass = '';
  const enableTail = fieldData.enableTail || 'yes';
  if (enableTail === 'yes') {
    if (textAlignment === 'left') {
      tailClass = 'has-tail-left';
    } else if (textAlignment === 'right') {
      tailClass = 'has-tail-right';
    } else if (textAlignment === 'center') {
      tailClass = 'has-tail-center';
    }
  }
  
  const fallbackAlert = customAlerts[type] || customAlerts['subscriber'];
  const alertBgColor = fieldData[\`alert_\${type}_bgColor\`] || fallbackAlert.bgColor;
  const alertMsgColor = fieldData[\`alert_\${type}_msgColor\`] || fallbackAlert.msgColor;
  
  let finalContentHtml = alertText;
  if (showUserMsg && userMsgText) {
    const parsedUserMsg = parseMarkdown(userMsgText, alertMsgColor);
    finalContentHtml += \`<div class="tokichat-alert-user-msg" style="margin-top: 6px; padding: 4px 0 0 0; border-top: 1px dashed \${alertMsgColor}44;">\${parsedUserMsg}</div>\`;
  }
  
  row.innerHTML = \`
    <div class="tokichat-bubble \${tailClass}" style="background-color: \${alertBgColor} !important;">
      <div class="tokichat-text" style="color: \${alertMsgColor} !important;">
        \${finalContentHtml}
      </div>
    </div>
  \`;
  
  const bubbleElem = row.querySelector('.tokichat-bubble');
  if (bubbleElem) {
    bubbleElem.style.setProperty('--bubble-bg', alertBgColor);
  }
  
  container.appendChild(row);
  messageCount++;
  
  const limit = fieldData.chatLimit || 10;
  const rows = container.getElementsByClassName('tokichat-row');
  if (rows.length > limit) {
    container.removeChild(rows[0]);
  }
  
  container.scrollTop = container.scrollHeight;
  
  const hideSecs = fieldData.hideAfter !== undefined ? parseInt(fieldData.hideAfter) : 0;
  if (hideSecs > 0) {
    setTimeout(() => {
      row.classList.add('fade-out');
      setTimeout(() => {
        if (row.parentNode) {
          row.parentNode.removeChild(row);
        }
      }, 400);
    }, hideSecs * 1000);
  }
}

function deleteMessage(msgId) {
  const elem = document.querySelector(\`[data-msgid="\${msgId}"]\`);
  if (elem) elem.remove();
}

function deleteMessagesOfUser(userId) {
  const elems = document.querySelectorAll(\`[data-userid="\${userId}"]\`);
  elems.forEach(elem => elem.remove());
}`;

      // Build out full settings FIELDS definitions for StreamElements
      let fieldsObj = {
        "enableTestSimulation": {
          "type": "dropdown",
          "label": "🔥 Test Simulator Mode",
          "value": "yes",
          "options": {
            "yes": "Yes, Simulate Messages",
            "no": "No, Live Chat Mode"
          },
          "group": "Simulator"
        },
        "enableAlerts": {
          "type": "dropdown",
          "label": "🚨 Enable Twitch Alerts Overlay",
          "value": config.enableAlerts ? "yes" : "no",
          "options": {
            "yes": "Yes, Show Alerts",
            "no": "No, Chat Only"
          },
          "group": "Twitch Alerts"
        },
        "showSubMessage": {
          "type": "dropdown",
          "label": "Show Custom Sub & Gift Messages",
          "value": config.showSubMessage ? "yes" : "no",
          "options": {
            "yes": "Yes",
            "no": "No"
          },
          "group": "Twitch Alerts"
        },
        "showCheerMessage": {
          "type": "dropdown",
          "label": "Show Custom Cheer Messages",
          "value": config.showCheerMessage ? "yes" : "no",
          "options": {
            "yes": "Yes",
            "no": "No"
          },
          "group": "Twitch Alerts"
        },
        "showTipMessage": {
          "type": "dropdown",
          "label": "Show Custom Tip Messages",
          "value": config.showTipMessage ? "yes" : "no",
          "options": {
            "yes": "Yes",
            "no": "No"
          },
          "group": "Twitch Alerts"
        },
        "bubbleBgColor": {
          "type": "colorpicker",
          "label": "Bubble Background Color",
          "value": config.bubbleBgColor,
          "group": "Bubble Styling"
        },
        "bubbleBorderColor": {
          "type": "colorpicker",
          "label": "Bubble Border Color",
          "value": config.bubbleBorderColor,
          "group": "Bubble Styling"
        },
        "bubbleBorderWidth": {
          "type": "slider",
          "label": "Bubble Border Width (px)",
          "value": config.bubbleBorderWidth,
          "min": 0,
          "max": 15,
          "step": 1,
          "group": "Bubble Styling"
        },
        "bubbleBorderRadius": {
          "type": "slider",
          "label": "Bubble Corner Roundness (px)",
          "value": config.bubbleBorderRadius,
          "min": 0,
          "max": 40,
          "step": 1,
          "group": "Bubble Styling"
        },
        "bubblePadding": {
          "type": "slider",
          "label": "Bubble Internal Padding (px)",
          "value": config.bubblePadding,
          "min": 5,
          "max": 40,
          "step": 1,
          "group": "Bubble Styling"
        },
        "bubbleRotation": {
          "type": "slider",
          "label": "Bubble Rotation (deg)",
          "value": config.bubbleRotation,
          "min": -15,
          "max": 15,
          "step": 1,
          "group": "Bubble Styling"
        },
        "uniformWidth": {
          "type": "dropdown",
          "label": "Uniform / Fixed Bubble Width",
          "value": config.uniformWidth ? "yes" : "no",
          "options": {
            "no": "No, Adjust to message length",
            "yes": "Yes, Fixed Width"
          },
          "group": "Bubble Styling"
        },
        "bubbleWidthPct": {
          "type": "slider",
          "label": "Custom Width (%)",
          "value": config.bubbleWidthPct,
          "min": 20,
          "max": 100,
          "step": 1,
          "group": "Bubble Styling"
        },
        "enableTail": {
          "type": "dropdown",
          "label": "Show Chat Tail",
          "value": config.enableTail ? "yes" : "no",
          "options": {
            "yes": "Yes, Show Tail",
            "no": "No, Hidden"
          },
          "group": "Bubble Styling"
        },
        "enableShadow": {
          "type": "dropdown",
          "label": "Show Chat Bubble Shadow",
          "value": config.enableShadow ? "yes" : "no",
          "options": {
            "yes": "Yes",
            "no": "No"
          },
          "group": "Bubble Styling"
        },
        "shadowIntensity": {
          "type": "slider",
          "label": "Shadow Intensity (%)",
          "value": config.shadowIntensity,
          "min": 10,
          "max": 100,
          "step": 1,
          "group": "Bubble Styling"
        },
        "bubbleSpacing": {
          "type": "slider",
          "label": "Bubble Spacing (px)",
          "value": config.bubbleSpacing,
          "min": 4,
          "max": 32,
          "step": 1,
          "group": "Bubble Styling"
        }
      };

      fieldsObj["usernameFontFamily"] = {
        "type": "googleFont",
        "label": "👑 Username Font Family",
        "value": config.usernameFontFamily,
        "group": "Typography"
      };
      fieldsObj["messageFontFamily"] = {
        "type": "googleFont",
        "label": "✍️ Message Font Family",
        "value": config.messageFontFamily,
        "group": "Typography"
      };
      fieldsObj["usernameFontSize"] = {
        "type": "slider",
        "label": "👑 Username Font Size (px)",
        "value": config.usernameFontSize,
        "min": 10,
        "max": 48,
        "step": 1,
        "group": "Typography"
      };
      fieldsObj["messageFontSize"] = {
        "type": "slider",
        "label": "💬 Message Font Size (px)",
        "value": config.messageFontSize,
        "min": 10,
        "max": 48,
        "step": 1,
        "group": "Typography"
      };
      fieldsObj["textAlignment"] = {
        "type": "dropdown",
        "label": "Text Alignment",
        "value": config.textAlignment,
        "options": {
          "left": "Left",
          "center": "Center",
          "right": "Right"
        },
        "group": "Typography"
      };
      fieldsObj["nickColor"] = {
        "type": "colorpicker",
        "label": "Fallback Nickname Color",
        "value": config.nickColor,
        "group": "Typography"
      };
      fieldsObj["overrideNameColor"] = {
        "type": "dropdown",
        "label": "Override Twitch Color",
        "value": config.overrideNameColor ? "yes" : "no",
        "options": {
          "no": "Keep Twitch Color",
          "yes": "Force Fallback Color"
        },
        "group": "Typography"
      };
      fieldsObj["msgColor"] = {
        "type": "colorpicker",
        "label": "Message Text Color",
        "value": config.msgColor,
        "group": "Typography"
      };
      fieldsObj["messageTransform"] = {
        "type": "dropdown",
        "label": "Message Capitalization",
        "value": config.messageTransform,
        "options": {
          "none": "As Is",
          "uppercase": "All UPPERCASE",
          "lowercase": "All lowercase"
        },
        "group": "Typography"
      };
      fieldsObj["enableSeparator"] = {
        "type": "dropdown",
        "label": "Enable Header Separator Line",
        "value": config.enableSeparator ? "yes" : "no",
        "options": {
          "no": "No",
          "yes": "Yes"
        },
        "group": "Typography"
      };
      fieldsObj["separatorStyle"] = {
        "type": "dropdown",
        "label": "Separator Line Style",
        "value": config.separatorStyle,
        "options": {
          "solid": "Solid Comic",
          "dashed": "Dashed Candy",
          "dotted": "Dotted Bubble",
          "double": "Double Ribbon"
        },
        "group": "Typography"
      };
      fieldsObj["separatorThickness"] = {
        "type": "slider",
        "label": "Separator Line Thickness (px)",
        "value": config.separatorThickness,
        "min": 1,
        "max": 8,
        "step": 1,
        "group": "Typography"
      };
      fieldsObj["separatorColor"] = {
        "type": "colorpicker",
        "label": "Separator Color",
        "value": config.separatorColor,
        "group": "Typography"
      };
      
      fieldsObj["hideCommands"] = {
        "type": "dropdown",
        "label": "Hide Messages Starting with ! (commands)",
        "value": config.hideCommands ? "yes" : "no",
        "options": {
          "yes": "Yes",
          "no": "No"
        },
        "group": "Behaviors"
      };
      fieldsObj["ignoredUsers"] = {
        "type": "text",
        "label": "Ignored Users (comma separated)",
        "value": config.ignoredUsers,
        "group": "Behaviors"
      };

      fieldsObj["chatLimit"] = {
        "type": "slider",
        "label": "Max Messages to Show",
        "value": config.chatLimit,
        "min": 2,
        "max": 30,
        "step": 1,
        "group": "Behaviors"
      };
      fieldsObj["hideAfter"] = {
        "type": "slider",
        "label": "Auto-Hide Message (seconds, 0=never)",
        "value": config.hideAfter,
        "min": 0,
        "max": 60,
        "step": 1,
        "group": "Behaviors"
      };
      fieldsObj["showBadges"] = {
        "type": "dropdown",
        "label": "Display Badges",
        "value": config.showBadges ? "yes" : "no",
        "options": {
          "yes": "Yes",
          "no": "No"
        },
        "group": "Behaviors"
      };
      fieldsObj["showUsername"] = {
        "type": "dropdown",
        "label": "Display Username",
        "value": config.showUsername ? "yes" : "no",
        "options": {
          "yes": "Yes",
          "no": "No"
        },
        "group": "Behaviors"
      };
      fieldsObj["messageAnimation"] = {
        "type": "dropdown",
        "label": "Message Entrance Animation",
        "value": config.messageAnimation,
        "options": {
          "bounce": "Cute Entry Bounce",
          "fade-up": "Fade Up",
          "fade-down": "Fade Down",
          "slide-right": "Slide Right",
          "slide-left": "Slide Left"
        },
        "group": "Behaviors"
      };
      fieldsObj["flowDirection"] = {
        "type": "dropdown",
        "label": "OBS Flow Direction / Alignment",
        "value": config.flowDirection,
        "options": {
          "flex-end": "Bottom to Top (Default)",
          "flex-start": "Top to Bottom"
        },
        "group": "Behaviors"
      };

      // Append standard role parameters
      Object.keys(config.roles).forEach(key => {
        const roleItem = config.roles[key];
        const labelPrefix = roleItem.name;
        
        fieldsObj[`${key}_enabled`] = {
          "type": "dropdown",
          "label": `Enable ${labelPrefix} Custom Badge`,
          "value": roleItem.enabled ? "yes" : "no",
          "options": { "yes": "Yes", "no": "No" },
          "group": `Role: ${labelPrefix}`
        };
        fieldsObj[`${key}_icon`] = {
          "type": "text",
          "label": `${labelPrefix} Badge Icon`,
          "value": roleItem.icon,
          "group": `Role: ${labelPrefix}`
        };
        fieldsObj[`${key}_fillColor`] = {
          "type": "colorpicker",
          "label": `${labelPrefix} Badge BG Color`,
          "value": roleItem.fillColor,
          "group": `Role: ${labelPrefix}`
        };
        fieldsObj[`${key}_iconColor`] = {
          "type": "colorpicker",
          "label": `${labelPrefix} Badge Icon Color`,
          "value": roleItem.iconColor,
          "group": `Role: ${labelPrefix}`
        };
        fieldsObj[`${key}_nameColor`] = {
          "type": "colorpicker",
          "label": `${labelPrefix} Name Color`,
          "value": roleItem.nameColor,
          "group": `Role: ${labelPrefix}`
        };
      });

      // Append alert parameters to FIELDS dynamically for StreamElements Dashboard (including Community Gift Sub)
      Object.keys(config.alerts).forEach(key => {
        const item = config.alerts[key];
        const labelPrefix = item.name;
        const seKey = key === 'donation' ? 'tip' : key;
        
        fieldsObj[`alert_${seKey}_bgColor`] = {
          "type": "colorpicker",
          "label": `${labelPrefix} Bubble BG Color`,
          "value": item.bgColor,
          "group": `Twitch Alert Styles`
        };
        fieldsObj[`alert_${seKey}_msgColor`] = {
          "type": "colorpicker",
          "label": `${labelPrefix} Message Text Color`,
          "value": item.msgColor,
          "group": `Twitch Alert Styles`
        };
      });

      const fieldsCode = JSON.stringify(fieldsObj, null, 2);

      const dataCode = `/* StreamElements Custom Event Payload references */
/* Standard Chat Message Event */
{
  "listener": "message",
  "event": {
    "msgId": "4a71b2d9-13fc-46bc-81d3-7d52a233be92",
    "userId": "100938472",
    "username": "StreamerName",
    "displayName": "StreamerName",
    "displayColor": "#FF85A2",
    "badges": [
      {
        "type": "subscriber",
        "version": "12",
        "url": "",
        "description": "Subscriber"
      }
    ],
    "emotes": [],
    "text": "Hello world! 🌸",
    "isSelf": false
  }
}

/* Twitch Community Gift Sub / Subgifted Event (subscriber-latest / subgifted / community-sub-latest) */
{
  "listener": "subscriber-latest",
  "event": {
    "name": "StreamerName",
    "displayName": "StreamerName",
    "sender": "StreamerName",
    "amount": 5,
    "bulkGifted": true,
    "isCommunityGift": true,
    "subgifted": true,
    "gifted": true,
    "tier": "1000",
    "message": "Enjoy the community gift subs everyone! 🎁✨"
  }
}`;

      if (activeCodeTab === 'html') {
        viewer.value = htmlCode;
      } else if (activeCodeTab === 'css') {
        viewer.value = cssCode;
      } else if (activeCodeTab === 'js') {
        viewer.value = jsCode;
      } else if (activeCodeTab === 'fields') {
        viewer.value = fieldsCode;
      } else if (activeCodeTab === 'data') {
        viewer.value = dataCode;
      }
    }