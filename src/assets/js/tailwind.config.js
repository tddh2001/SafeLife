// Cấu hình Tailwind dùng chung cho mọi màn. Nạp ngay sau script Tailwind CDN.
// Màu lấy từ biến CSS trong style.css nên giao diện tối chỉ cần đổi biến.
// Áp cài đặt giao diện sớm để không bị nháy màu khi tải trang.
(function () {
  var c = (name) => 'rgb(var(--' + name + ') / <alpha-value>)';
  tailwind.config = {
    darkMode: 'class',
    theme: {
      extend: {
        colors: {
          bg: c('bg'), card: c('card'), line: c('line'), ink: c('ink'), muted: c('muted'),
          primary: c('primary'), 'primary-soft': c('primary-soft'), 'on-primary': c('on-primary'),
          safe: c('safe'), sub: c('sub'), danger: c('danger'), lock: c('lock'),
        },
        fontFamily: { sans: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'] },
        borderRadius: { card: '16px' },
      },
    },
  };

  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var theme = get('sl-theme') || 'auto';
  var dark = theme === 'dark' || (theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  var motion = get('sl-mot');
  var still = motion ? motion === '0' : matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.toggle('dark', dark);
  document.documentElement.classList.toggle('still', still);
})();
