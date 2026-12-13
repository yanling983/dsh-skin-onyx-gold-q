window.__ModuleLoader__.load({
  id: 'dsh-skin-onyx-gold-q',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const ID = 'dshm-onyx-gold-q'
    const OPT_OUT = 'dshm.onyxGoldQ.optOut'

    /* 黑金·鲸鱼娘 Q版：近黑表面 + 暖白文字 + 金色强调 */
    const tokens = {
      /* 表面 */
      '--dsw-alias-bg-base': '#0a0a0c',
      '--dsw-alias-bg-document-preview': '#0a0a0c',
      '--dsw-alias-bg-presentation-stage': '#000000',
      '--dsw-alias-bg-layer-1': '#111114',
      '--dsw-alias-bg-layer-2': '#16161a',
      '--dsw-alias-bg-layer-3': '#1c1c22',
      '--dsw-alias-bg-overlay': '#1a1a20',
      '--dsw-alias-bg-module-platform': '#16161a',
      '--dsw-alias-bg-multi-select': '#1a1a20',
      '--dsw-alias-bg-skeleton': 'rgba(212,175,55,0.08)',
      '--dsw-alias-card-fill': '#121216',
      '--dsw-alias-card-fill-hover': '#18181e',
      '--dsw-alias-hovercard-bg': '#17171c',
      '--dsw-alias-markdown-code-block': '#0e0e11',
      '--dsw-alias-markdown-code-block-banner': '#15151a',
      '--dsw-alias-markdown-inline-code': '#1b1b21',
      '--dsw-alias-markdown-citation': '#1b1b21',
      '--dsw-alias-markdown-placeholder': '#15151a',
      '--dsw-alias-markdown-tag': '#1b1b21',
      '--dsw-alias-markdown-code-segment-selected': '#1c1c22',
      '--dsw-alias-markdown-code-segment-unselected': '#0e0e11',
      '--dsw-specific-input-major': '#15151a',
      '--dsw-specific-login-input': '#101013',
      '--dsw-specific-bubble': '#141419',
      '--dsw-specific-bubble-highlight': '#1b1b22',
      '--dsw-specific-sidebar-fill': '#08080a',
      '--dsw-specific-sidebar-nav-item-active': '#1a1a21',
      '--dsw-specific-sidebar-nav-item-active-accent': '#23232b',
      '--dsw-alias-button-elevated-fill': '#1a1a20',
      '--dsw-alias-button-floating-fill': '#17171c',
      '--dsw-alias-button-floating-hover': '#1f1f26',
      '--dsw-alias-button-ghost-active-fill': '#1a1a20',
      '--dsw-alias-button-ghost-active-hover': '#202027',

      /* 文字 */
      '--dsw-alias-label-primary': '#f3ecdc',
      '--dsw-alias-label-primary-bluish': '#f3ecdc',
      '--dsw-alias-label-primary-dimmed': '#ded5c0',
      '--dsw-alias-label-secondary': '#c6bda8',
      '--dsw-alias-label-tertiary': '#978e7a',
      '--dsw-alias-label-caption': '#7a7262',
      '--dsw-alias-label-dimmed': '#3b372f',
      '--dsw-alias-label-primary-inverted': '#14110a',
      '--dsw-alias-label-shimmer': 'rgba(243,236,220,0.45)',
      '--dsw-alias-hovercard-label-primary': '#f3ecdc',
      '--dsw-alias-hovercard-label-secondary': '#c6bda8',
      '--dsw-alias-hovercard-label-tertiary': '#978e7a',

      /* 描边 */
      '--dsw-alias-border-l1': 'rgba(240,228,196,0.06)',
      '--dsw-alias-border-l2': 'rgba(240,228,196,0.12)',
      '--dsw-alias-border-l3': 'rgba(240,228,196,0.18)',
      '--dsw-alias-border-l4': 'rgba(240,228,196,0.26)',
      '--dsw-alias-border-selected': '#d4af37',

      /* 金色强调 */
      '--dsw-alias-brand-primary': '#d4af37',
      '--dsw-alias-brand-primary-invert': '#f3ecdc',
      '--dsw-alias-brand-text': '#e9d9a8',
      '--dsw-alias-link': '#e8c766',
      '--dsw-alias-state-business-primary': '#d4af37',
      '--dsw-alias-state-business-tertiary': '#3a2f12',
      '--dsw-alias-button-primary-hover': '#e6c65a',
      '--dsw-alias-appearance-selected-border': '#d4af37',
      '--dsw-alias-appearance-selected-fill': '#2a2410',
      '--dsw-alias-bg-document-selection': 'rgba(212,175,55,0.28)',

      /* 交互与滚动条 */
      '--dsw-alias-interactive-bg-hover': 'rgba(212,175,55,0.08)',
      '--dsw-alias-interactive-bg-active': 'rgba(212,175,55,0.14)',
      '--dsw-alias-interactive-bg-hover-accent': 'rgba(212,175,55,0.22)',
      '--dsw-alias-interactive-bg-hover-solid': '#1c1c22',
      '--dsw-alias-scrollbar-bg-l1': 'rgba(212,175,55,0.18)',
      '--dsw-alias-scrollbar-bg-l2': 'rgba(212,175,55,0.26)',
      '--dsw-alias-scrollbar-hover-l1': 'rgba(212,175,55,0.32)',
      '--dsw-alias-scrollbar-hover-l2': 'rgba(212,175,55,0.42)',
    }

    function SkinRow(props) {
      const theme = props.theme
      const pref = typeof props.useTheme === 'function' ? props.useTheme(s => s.preference) : undefined
      const active = pref === ID
      const enable = () => {
        try { localStorage.removeItem(OPT_OUT) } catch {}
        try { theme.setTheme(ID) } catch {}
      }
      const disable = () => {
        try { localStorage.setItem(OPT_OUT, '1') } catch {}
        try { theme.setTheme('dark') } catch {}
      }
      return h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '10px 0' } },
        h('div', { style: { minWidth: 0 } },
          h('div', { style: { fontSize: '13px', fontWeight: 600 } }, '黑金·鲸鱼娘 Q版'),
          h('div', { style: { fontSize: '12px', opacity: 0.6, marginTop: '2px' } },
            active ? '已启用：Q版水印 + 黑金配色' : '当前主题：' + String(pref === undefined ? '未知' : pref) + ' · Q版鲸鱼娘黑金皮肤'),
        ),
        h('button', {
          type: 'button',
          onClick: active ? disable : enable,
          style: {
            border: '1px solid color-mix(in srgb, currentColor 20%, transparent)',
            background: active ? 'color-mix(in srgb, #d4af37 18%, transparent)' : 'transparent',
            color: 'inherit', borderRadius: '8px', padding: '4px 14px',
            fontSize: '12px', cursor: 'pointer', flex: 'none',
          },
        }, active ? '停用' : '启用'),
      )
    }

    return {
      inject: ['theme', 'slots'],
      apply(ctx) {
        const theme = ctx.get('theme') || ctx.theme
        if (!theme || typeof theme.register !== 'function') return

        const docEl = document.documentElement
        const syncSkinClass = () => {
          let pref
          try { pref = theme.getTheme().preference } catch { return }
          docEl.classList.toggle('dshm-onyx-q', pref === ID)
        }

        const whale = 'data:image/webp;base64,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'
        if (whale !== '') {
          ctx.effect(() => {
            const style = document.createElement('style')
            style.id = 'dshm-onyx-q-whale'
            style.textContent = 'html.dshm-onyx-q .wSkVaW_root{'
              + 'background-image:url("' + whale + '");'
              + 'background-repeat:no-repeat;'
              + 'background-position:right -8vw bottom 2vh;'
              + 'background-size:auto 72vh;'
              + 'background-blend-mode:screen;'
              + '}'
            document.head.append(style)
            return () => style.remove()
          }, 'onyx-gold-q: whale watermark')
        }
        ctx.effect(() => () => docEl.classList.remove('dshm-onyx-q'), 'onyx-gold-q: remove class on dispose')

        ctx.slots.inject('settings.general.item', () => ctx.slots.register({
          name: 'settings.general.item',
          id: 'onyx-gold-q-settings',
          order: 60,
        }, props => h(SkinRow, { ...props, theme })))

        ctx.effect(() => {
          try { return theme.register({ id: ID, colorScheme: 'dark', tokens }) } catch (error) { return () => {} }
        }, 'onyx-gold-q: register theme')

        // 用户主动切到内置主题时记住，下次启动不再强行拉回皮肤；切回皮肤则清除。
        let last = theme.getTheme().preference
        ctx.effect(() => ctx.on('theme/change', () => {
          let pref
          try { pref = theme.getTheme().preference } catch { return }
          if (pref === last) return
          try {
            if (last === ID && pref !== ID) localStorage.setItem(OPT_OUT, '1')
            if (pref === ID) localStorage.removeItem(OPT_OUT)
          } catch {}
          last = pref
          syncSkinClass()
        }), 'onyx-gold-q: remember opt-out')

        // 主题偏好会被 Host 设置回填覆盖，启动后 10 秒内做几次纠正；用户手动切走则尊重 optOut。
        try {
          if (localStorage.getItem(OPT_OUT) !== '1') {
            let tries = 0
            const enforce = () => {
              let pref
              try { pref = theme.getTheme().preference } catch { return }
              if (pref !== ID) { try { theme.setTheme(ID) } catch {} }
              tries += 1
              if (tries < 20 && localStorage.getItem(OPT_OUT) !== '1') window.setTimeout(enforce, 500)
            }
            enforce()
          }
        } catch {}
        syncSkinClass()
      },
    }
  },
})
