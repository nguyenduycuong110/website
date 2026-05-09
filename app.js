let orders = [
  { id: 1, product: "iPhone 16 Pro Max", quantity: 2, price: 69980000, date: "2026-05-09", status: "Đã giao", buyer: "Nguyễn Văn A", address: "Hà Nội", paymentMethod: "Thẻ tín dụng" },
  { id: 2, product: "Samsung Galaxy S25 Ultra", quantity: 1, price: 28990000, date: "2026-05-09", status: "Đã xác nhận", buyer: "Trần Thị B", address: "TP.HCM", paymentMethod: "Chuyển khoản" },
  { id: 3, product: "Xiaomi 14T Pro", quantity: 3, price: 41970000, date: "2026-05-08", status: "Đã giao", buyer: "Lê Văn C", address: "Đà Nẵng", paymentMethod: "Tiền mặt" },
  { id: 4, product: "OPPO Reno12 Pro", quantity: 2, price: 33980000, date: "2026-05-08", status: "Đang giao", buyer: "Phạm Thị D", address: "Hải Phòng", paymentMethod: "Thẻ tín dụng" },
  { id: 5, product: "iPhone 16 Pro Max", quantity: 1, price: 34990000, date: "2026-05-07", status: "Đã giao", buyer: "Hoàng Văn E", address: "Cần Thơ", paymentMethod: "Chuyển khoản" },
  { id: 6, product: "Samsung Galaxy S25 Ultra", quantity: 2, price: 57980000, date: "2026-05-07", status: "Đã xác nhận", buyer: "Đỗ Thị F", address: "Hà Nội", paymentMethod: "Tiền mặt" },
  { id: 7, product: "Xiaomi 14T Pro", quantity: 5, price: 69950000, date: "2026-05-06", status: "Đã giao", buyer: "Bùi Văn G", address: "TP.HCM", paymentMethod: "Thẻ tín dụng" },
  { id: 8, product: "OPPO Reno12 Pro", quantity: 1, price: 16990000, date: "2026-05-06", status: "Đang giao", buyer: "Vũ Thị H", address: "Đà Nẵng", paymentMethod: "Chuyển khoản" },
  { id: 9, product: "iPhone 16 Pro Max", quantity: 3, price: 104970000, date: "2026-05-05", status: "Đã giao", buyer: "Ngô Văn I", address: "Hải Phòng", paymentMethod: "Tiền mặt" },
  { id: 10, product: "Samsung Galaxy S25 Ultra", quantity: 2, price: 57980000, date: "2026-05-04", status: "Đã giao", buyer: "Đinh Thị J", address: "Cần Thơ", paymentMethod: "Thẻ tín dụng" },
  { id: 11, product: "Xiaomi 14T Pro", quantity: 4, price: 55960000, date: "2026-04-09", status: "Đã giao", buyer: "Lý Văn K", address: "Hà Nội", paymentMethod: "Chuyển khoản" },
  { id: 12, product: "OPPO Reno12 Pro", quantity: 2, price: 33980000, date: "2026-04-08", status: "Đã giao", buyer: "Trịnh Thị L", address: "TP.HCM", paymentMethod: "Tiền mặt" },
  { id: 13, product: "iPhone 16 Pro Max", quantity: 1, price: 34990000, date: "2025-12-20", status: "Đã giao", buyer: "Mai Văn M", address: "Đà Nẵng", paymentMethod: "Thẻ tín dụng" },
  { id: 14, product: "Samsung Galaxy S25 Ultra", quantity: 2, price: 57980000, date: "2025-11-15", status: "Đã giao", buyer: "Tô Thị N", address: "Hải Phòng", paymentMethod: "Chuyển khoản" },
  { id: 15, product: "Xiaomi 14T Pro", quantity: 3, price: 41970000, date: "2025-07-10", status: "Đã giao", buyer: "Đặng Văn O", address: "Cần Thơ", paymentMethod: "Tiền mặt" },
  { id: 16, product: "OPPO Reno12 Pro", quantity: 1, price: 16990000, date: "2025-03-05", status: "Đã giao", buyer: "Đoàn Thị P", address: "Hà Nội", paymentMethod: "Thẻ tín dụng" },
  { id: 17, product: "iPhone 16 Pro Max", quantity: 2, price: 69980000, date: "2025-01-22", status: "Đã giao", buyer: "Phan Văn Q", address: "TP.HCM", paymentMethod: "Chuyển khoản" }
];

let mainChart = null;
let currentChartView = 'day';
const today = new Date();
let selectedDate = today.toISOString().slice(0, 10);
let selectedMonth = today.toISOString().slice(0, 7);
let selectedYear = today.getFullYear();
let editingId = null;
let editingOrderId = null;
let currentProductImage = null;

function updateDashboardStats() {
  const totalProductsEl = document.getElementById('total-products');
  const totalValueEl = document.getElementById('total-value');
  const todayOrdersEl = document.getElementById('today-orders');
  const monthRevenueEl = document.getElementById('month-revenue');

  if (totalProductsEl) totalProductsEl.textContent = products.length;
  const inventoryValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);
  if (totalValueEl) totalValueEl.textContent = inventoryValue.toLocaleString('vi-VN') + ' ₫';
  const todayStr = today.toISOString().slice(0, 10);
  const todayOrders = orders.filter(o => o.date === todayStr).length;
  if (todayOrdersEl) todayOrdersEl.textContent = todayOrders;
  const currentMonth = today.toISOString().slice(0, 7);
  const monthRevenue = orders
    .filter(o => o.date.startsWith(currentMonth))
    .reduce((sum, o) => sum + o.price, 0);
  if (monthRevenueEl) monthRevenueEl.textContent = monthRevenue.toLocaleString('vi-VN') + ' ₫';
}

function renderProducts(filtered = products) {
  const container = document.getElementById('product-list');
  if (!container) return;
  container.innerHTML = '';
  filtered.forEach(p => {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-3xl overflow-hidden card-hover shadow';
    card.innerHTML = `
      <img src="${p.image}" class="w-full h-52 object-cover">
      <div class="p-5">
        <p class="text-blue-600">${p.brand}</p>
        <h3 class="font-bold mt-1">${p.name}</h3>
        <p class="text-2xl font-bold mt-3">${p.price.toLocaleString('vi-VN')} ₫</p>
        <p class="text-green-600">Tồn kho: ${p.stock}</p>
        <div class="mt-4 flex gap-2">
          <button onclick="editProduct(${p.id})" class="flex-1 py-2 bg-blue-100 text-blue-700 rounded-xl">Sửa</button>
          <button onclick="deleteProduct(${p.id})" class="flex-1 py-2 bg-red-100 text-red-700 rounded-xl">Xóa</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function renderOrders(filtered = orders) {
  const tbody = document.getElementById('orders-table-body');
  if (!tbody) return;
  tbody.innerHTML = '';

  filtered.forEach(order => {
    const statusColor = {
      'Chờ xử lý': 'bg-yellow-100 text-yellow-800',
      'Đã xác nhận': 'bg-blue-100 text-blue-800',
      'Đang giao': 'bg-purple-100 text-purple-800',
      'Đã giao': 'bg-green-100 text-green-800',
      'Hủy': 'bg-red-100 text-red-700'
    };
    const date = new Date(order.date + 'T00:00:00').toLocaleDateString('vi-VN');
    tbody.innerHTML += `
      <tr class="hover:bg-gray-50 transition-all">
        <td class="px-6 py-4 text-sm">${order.id}</td>
        <td class="px-6 py-4 text-sm font-medium">${order.product}</td>
        <td class="px-6 py-4 text-sm">${order.quantity}</td>
        <td class="px-6 py-4 text-sm font-semibold text-blue-600">${order.price.toLocaleString('vi-VN')} ₫</td>
        <td class="px-6 py-4 text-sm">${date}</td>
        <td class="px-6 py-4 text-sm">${order.buyer}</td>
        <td class="px-6 py-4 text-sm">${order.address}</td>
        <td class="px-6 py-4 text-sm">${order.paymentMethod}</td>
        <td class="px-6 py-4 text-sm">
          <span class="px-3 py-1 rounded-full text-xs font-medium ${statusColor[order.status] || 'bg-gray-100'}">${order.status}</span>
        </td>
        <td class="px-6 py-4 text-sm space-x-2">
          <button onclick="editOrder(${order.id})" class="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition">Sửa</button>
          <button onclick="deleteOrder(${order.id})" class="px-3 py-1 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition">Xóa</button>
        </td>
      </tr>
    `;
  });
}

function buildYearOptions() {
  const currentYear = today.getFullYear();
  const yearSet = new Set(orders.map(o => new Date(o.date).getFullYear()));
  yearSet.add(currentYear);
  const years = Array.from(yearSet).sort((a, b) => b - a);
  const yearSelect = document.getElementById('filter-year');
  if (!yearSelect) return;
  yearSelect.innerHTML = years.map(y => `<option value="${y}">${y}</option>`).join('');
  if (!years.includes(selectedYear)) {
    selectedYear = currentYear;
  }
  yearSelect.value = selectedYear;
}

function getSummaryForView(view) {
  let filtered = [];
  if (view === 'day') {
    filtered = orders.filter(o => o.date === selectedDate);
  } else if (view === 'month') {
    filtered = orders.filter(o => o.date.startsWith(selectedMonth));
  } else if (view === 'year') {
    filtered = orders.filter(o => new Date(o.date).getFullYear() === selectedYear);
  }
  const total = filtered.reduce((sum, o) => sum + o.price, 0);
  const avg = filtered.length > 0 ? total / filtered.length : 0;
  const max = filtered.length > 0 ? Math.max(...filtered.map(o => o.price)) : 0;
  const min = filtered.length > 0 ? Math.min(...filtered.map(o => o.price)) : 0;
  return { total, avg, max, min };
}

function renderFilters() {
  const dateContainer = document.getElementById('filter-date-container');
  const monthContainer = document.getElementById('filter-month-container');
  const yearContainer = document.getElementById('filter-year-container');
  const dateInput = document.getElementById('filter-date');
  const monthInput = document.getElementById('filter-month');
  const yearSelect = document.getElementById('filter-year');
  if (!dateContainer || !monthContainer || !yearContainer || !dateInput || !monthInput || !yearSelect) return;

  dateContainer.classList.toggle('hidden', currentChartView !== 'day');
  monthContainer.classList.toggle('hidden', currentChartView !== 'month');
  yearContainer.classList.toggle('hidden', currentChartView !== 'year');

  dateInput.value = selectedDate;
  monthInput.value = selectedMonth;
  yearSelect.value = selectedYear;
}

function formatRevenue(value) {

  return value.toLocaleString('vi-VN') + ' ₫';
}

function getDataForView(view) {
  if (view === 'day') {
    const dailyRevenue = orders
      .filter(o => o.date === selectedDate)
      .reduce((sum, o) => sum + o.price, 0);
    return {
      labels: [selectedDate.replace(/(\d{4})-(\d{2})-(\d{2})/, '$3/$2/$1')],
      data: [dailyRevenue]
    };
  } else if (view === 'month') {
    const dailyData = {};
    orders.forEach(o => {
      if (o.date.startsWith(selectedMonth)) {
        dailyData[o.date] = (dailyData[o.date] || 0) + o.price;
      }
    });
    const sortedDates = Object.keys(dailyData).sort();
    const labels = sortedDates.map(d => `${d.slice(8)}/${d.slice(5, 7)}`);
    return {
      labels: labels,
      data: sortedDates.map(d => dailyData[d])
    };
  } else if (view === 'year') {
    const yearRevenue = orders
      .filter(o => new Date(o.date).getFullYear() === selectedYear)
      .reduce((sum, o) => sum + o.price, 0);
    return {
      labels: [String(selectedYear)],
      data: [yearRevenue]
    };
  }
  return { labels: [], data: [] };
}

function switchChartView(view) {
  currentChartView = view;
  ['day', 'month', 'year'].forEach(type => {
    const button = document.getElementById(`btn-${type}`);
    if (!button) return;
    button.classList.toggle('bg-blue-100', type === view);
    button.classList.toggle('text-blue-700', type === view);
    button.classList.toggle('bg-gray-100', type !== view);
    button.classList.toggle('text-gray-700', type !== view);
  });
  renderFilters();
  renderReports();
}

function renderReports() {
  const summary = getSummaryForView(currentChartView);
  buildYearOptions();
  renderFilters();

  const hoverTotal = document.getElementById('hover-total');
  const hoverAvg = document.getElementById('hover-avg');
  const hoverMax = document.getElementById('hover-max');
  const hoverMin = document.getElementById('hover-min');
  if (hoverTotal) hoverTotal.textContent = formatRevenue(summary.total);
  if (hoverAvg) hoverAvg.textContent = formatRevenue(summary.avg);
  if (hoverMax) hoverMax.textContent = formatRevenue(summary.max);
  if (hoverMin) hoverMin.textContent = formatRevenue(summary.min);

  const chartData = getDataForView(currentChartView);
  const chartCanvas = document.getElementById('mainChart');
  if (!chartCanvas) return;
  const ctx = chartCanvas.getContext('2d');
  if (!ctx) return;
  if (mainChart) mainChart.destroy();
  mainChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: chartData.labels,
      datasets: [{
        label: 'Doanh thu (₫)',
        data: chartData.data,
        backgroundColor: 'rgba(59, 130, 246, 0.7)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 2,
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: true, position: 'top' }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: value => value >= 1000000 ? (value / 1000000).toFixed(0) + 'M' : value.toLocaleString('vi-VN')
          }
        }
      }
    }
  });
}

function showAddForm() {
  editingId = null;
  currentProductImage = null;
  const modalTitle = document.getElementById('modal-title');
  const productForm = document.getElementById('product-form');
  const imagePreview = document.getElementById('image-preview');
  if (modalTitle) modalTitle.textContent = 'Thêm sản phẩm mới';
  if (productForm) productForm.reset();
  if (imagePreview) imagePreview.classList.add('hidden');
  const modal = document.getElementById('modal');
  if (modal) modal.classList.remove('hidden');
}

function closeModal() {
  const modal = document.getElementById('modal');
  const productForm = document.getElementById('product-form');
  const imagePreview = document.getElementById('image-preview');
  if (modal) modal.classList.add('hidden');
  if (productForm) productForm.reset();
  if (imagePreview) imagePreview.classList.add('hidden');
  currentProductImage = null;
  editingId = null;
}

function editProduct(id) {
  editingId = id;
  const product = products.find(p => p.id === id);
  if (!product) return;
  const modalTitle = document.getElementById('modal-title');
  const imagePreview = document.getElementById('image-preview');
  if (modalTitle) modalTitle.textContent = 'Sửa sản phẩm';
  document.getElementById('name').value = product.name;
  document.getElementById('brand').value = product.brand;
  document.getElementById('price').value = product.price;
  document.getElementById('stock').value = product.stock;
  if (imagePreview) {
    imagePreview.src = product.image;
    imagePreview.classList.remove('hidden');
  }
  currentProductImage = product.image;
  const modal = document.getElementById('modal');
  if (modal) modal.classList.remove('hidden');
}

function deleteProduct(id) {
  if (!confirm('Bạn chắc chắn muốn xóa sản phẩm này?')) return;
  const index = products.findIndex(p => p.id === id);
  if (index !== -1) products.splice(index, 1);
  renderProducts();
  updateDashboardStats();
}

function editOrder(id) {
  const order = orders.find(o => o.id === id);
  if (!order) return;
  alert('Chức năng sửa đơn hàng chưa được hỗ trợ.');
}

function deleteOrder(id) {
  if (!confirm('Bạn chắc chắn muốn xóa đơn hàng này?')) return;
  const index = orders.findIndex(o => o.id === id);
  if (index !== -1) orders.splice(index, 1);
  renderOrders();
}

async function loadComponents() {
  const pages = ['dashboard', 'products', 'orders', 'reports'];
  for (const page of pages) {
    const container = document.getElementById(`page-${page}`);
    if (!container) continue;
    try {
      const response = await fetch(`components/${page}.html`);
      if (!response.ok) throw new Error(`Không tải được component ${page}`);
      container.innerHTML = await response.text();
    } catch (error) {
      console.error(error);
    }
  }
}

function showPage(page) {
  document.querySelectorAll('#page-dashboard, #page-products, #page-orders, #page-reports').forEach(el => el.classList.add('hidden'));
  const pageEl = document.getElementById(`page-${page}`);
  if (pageEl) {
    pageEl.classList.remove('hidden');
  }

  document.querySelectorAll('#nav-dashboard, #nav-products, #nav-orders, #nav-reports').forEach(link => link.classList.remove('nav-active'));
  const navLink = document.getElementById(`nav-${page}`);
  if (navLink) {
    navLink.classList.add('nav-active');
  }

  const titleMap = {
    dashboard: 'Dashboard',
    products: 'Quản lý Sản phẩm',
    orders: 'Quản lý Đơn hàng',
    reports: 'Thống kê'
  };
  const titleEl = document.getElementById('page-title');
  if (titleEl) {
    titleEl.textContent = titleMap[page] || 'Dashboard';
  }
}

window.showPage = showPage;

function attachDomEventListeners() {
  const imageInput = document.getElementById('image');
  if (imageInput) {
    imageInput.addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = event => {
        currentProductImage = event.target.result;
        const preview = document.getElementById('image-preview');
        if (preview) {
          preview.src = currentProductImage;
          preview.classList.remove('hidden');
        }
      };
      reader.readAsDataURL(file);
    });
  }

  const productForm = document.getElementById('product-form');
  if (productForm) {
    productForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const brand = document.getElementById('brand').value.trim();
      const price = parseInt(document.getElementById('price').value, 10);
      const stock = parseInt(document.getElementById('stock').value, 10);
      if (editingId) {
        const product = products.find(p => p.id === editingId);
        if (product) {
          product.name = name;
          product.brand = brand;
          product.price = price;
          product.stock = stock;
          if (currentProductImage) product.image = currentProductImage;
          alert('Sản phẩm đã được cập nhật!');
        }
      } else {
        products.push({
          id: Math.max(0, ...products.map(p => p.id)) + 1,
          name,
          brand,
          price,
          stock,
          image: currentProductImage || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600'
        });
        alert('Sản phẩm đã được thêm!');
      }
      renderProducts();
      updateDashboardStats();
      closeModal();
    });
  }

  const globalSearch = document.getElementById('global-search');
  if (globalSearch) {
    globalSearch.addEventListener('input', e => {
      const searchTerm = e.target.value.toLowerCase();
      const filtered = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm) ||
        p.brand.toLowerCase().includes(searchTerm)
      );
      renderProducts(filtered);
    });
  }

  const orderSearch = document.getElementById('order-search');
  if (orderSearch) {
    orderSearch.addEventListener('input', e => {
      const searchTerm = e.target.value.toLowerCase();
      const filtered = orders.filter(o =>
        o.product.toLowerCase().includes(searchTerm) ||
        o.buyer.toLowerCase().includes(searchTerm) ||
        o.address.toLowerCase().includes(searchTerm) ||
        o.paymentMethod.toLowerCase().includes(searchTerm) ||
        o.date.toLowerCase().includes(searchTerm) ||
        o.status.toLowerCase().includes(searchTerm)
      );
      renderOrders(filtered);
    });
  }

  const modal = document.getElementById('modal');
  if (modal) {
    modal.addEventListener('click', e => {
      if (e.target.id === 'modal') closeModal();
    });
  }

  const modalOrder = document.getElementById('modal-order');
  if (modalOrder) {
    modalOrder.addEventListener('click', e => {
      if (e.target.id === 'modal-order') closeOrderModal();
    });
  }

  ['dashboard', 'products', 'orders', 'reports'].forEach(page => {
    const navLink = document.getElementById(`nav-${page}`);
    if (navLink) {
      navLink.addEventListener('click', e => {
        e.preventDefault();
        showPage(page);
      });
    }
  });

  const filterDate = document.getElementById('filter-date');
  if (filterDate) {
    filterDate.addEventListener('change', e => {
      selectedDate = e.target.value;
      renderReports();
    });
  }

  const filterMonth = document.getElementById('filter-month');
  if (filterMonth) {
    filterMonth.addEventListener('change', e => {
      selectedMonth = e.target.value;
      renderReports();
    });
  }

  const filterYear = document.getElementById('filter-year');
  if (filterYear) {
    filterYear.addEventListener('change', e => {
      selectedYear = parseInt(e.target.value, 10);
      renderReports();
    });
  }
}

async function showAddOrderForm() {
  alert('Chức năng tạo đơn hàng đang được phát triển.');
}

function closeOrderModal() {
  const modalOrder = document.getElementById('modal-order');
  if (modalOrder) modalOrder.classList.add('hidden');
}

async function initializeApp() {
  await loadComponents();
  attachDomEventListeners();
  renderProducts();
  renderOrders();
  renderReports();
  updateDashboardStats();
  showPage('dashboard');
}

window.addEventListener('DOMContentLoaded', initializeApp);
