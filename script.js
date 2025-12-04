// 全局变量
let currentSection = 'dashboard';

// 模拟数据
const mockData = {
    products: [
        { id: 1, name: '智能手机 X1', category: '电子产品', price: 2999.00, stock: 50, status: '在售' },
        { id: 2, name: '无线耳机 Pro', category: '电子产品', price: 899.00, stock: 100, status: '在售' },
        { id: 3, name: '智能手表', category: '电子产品', price: 1599.00, stock: 30, status: '在售' },
        { id: 4, name: '蓝牙音箱', category: '电子产品', price: 499.00, stock: 75, status: '在售' },
        { id: 5, name: '办公椅', category: '家居用品', price: 1299.00, stock: 25, status: '在售' },
        { id: 6, name: '办公桌', category: '家居用品', price: 1899.00, stock: 15, status: '在售' },
        { id: 7, name: '沙发', category: '家居用品', price: 3499.00, stock: 10, status: '在售' },
        { id: 8, name: '洗衣机', category: '家居用品', price: 2499.00, stock: 20, status: '在售' },
        { id: 9, name: 'T恤', category: '服装服饰', price: 129.00, stock: 200, status: '在售' },
        { id: 10, name: '牛仔裤', category: '服装服饰', price: 299.00, stock: 150, status: '在售' }
    ],
    orders: [
        { id: 1, customerName: '张三', date: '2024-01-15', totalAmount: 3498.00, status: '已发货' },
        { id: 2, customerName: '李四', date: '2024-01-15', totalAmount: 899.00, status: '处理中' },
        { id: 3, customerName: '王五', date: '2024-01-14', totalAmount: 1599.00, status: '已付款' },
        { id: 4, customerName: '赵六', date: '2024-01-14', totalAmount: 499.00, status: '已取消' },
        { id: 5, customerName: '孙七', date: '2024-01-13', totalAmount: 4798.00, status: '已发货' },
        { id: 6, customerName: '周八', date: '2024-01-13', totalAmount: 2499.00, status: '处理中' },
        { id: 7, customerName: '吴九', date: '2024-01-12', totalAmount: 299.00, status: '已付款' },
        { id: 8, customerName: '郑十', date: '2024-01-12', totalAmount: 129.00, status: '已付款' },
        { id: 9, customerName: '钱一', date: '2024-01-11', totalAmount: 1899.00, status: '已发货' },
        { id: 10, customerName: '冯二', date: '2024-01-11', totalAmount: 3499.00, status: '处理中' }
    ],
    customers: [
        { id: 1, name: '张三', contact: '张经理', phone: '13800138000', email: 'zhangsan@example.com', address: '北京市朝阳区' },
        { id: 2, name: '李四', contact: '李主管', phone: '13800138001', email: 'lisi@example.com', address: '上海市浦东新区' },
        { id: 3, name: '王五', contact: '王总监', phone: '13800138002', email: 'wangwu@example.com', address: '广州市天河区' },
        { id: 4, name: '赵六', contact: '赵经理', phone: '13800138003', email: 'zhaoliu@example.com', address: '深圳市南山区' },
        { id: 5, name: '孙七', contact: '孙主管', phone: '13800138004', email: 'sunqi@example.com', address: '杭州市西湖区' },
        { id: 6, name: '周八', contact: '周总监', phone: '13800138005', email: 'zhouba@example.com', address: '南京市玄武区' },
        { id: 7, name: '吴九', contact: '吴经理', phone: '13800138006', email: 'wujiu@example.com', address: '成都市锦江区' },
        { id: 8, name: '郑十', contact: '郑主管', phone: '13800138007', email: 'zhengshi@example.com', address: '武汉市洪山区' },
        { id: 9, name: '钱一', contact: '钱总监', phone: '13800138008', email: 'qianyi@example.com', address: '重庆市渝中区' },
        { id: 10, name: '冯二', contact: '冯经理', phone: '13800138009', email: 'fenger@example.com', address: '西安市雁塔区' }
    ],
    salesData: [
        { month: '1月', sales: 85000 },
        { month: '2月', sales: 92000 },
        { month: '3月', sales: 105000 },
        { month: '4月', sales: 120000 },
        { month: '5月', sales: 115000 },
        { month: '6月', sales: 130000 },
        { month: '7月', sales: 145000 },
        { month: '8月', sales: 152000 },
        { month: '9月', sales: 168000 },
        { month: '10月', sales: 185000 },
        { month: '11月', sales: 210000 },
        { month: '12月', sales: 250000 }
    ]
};

// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化页面
    initPage();
    
    // 设置导航栏点击事件
    setNavigationEvents();
    
    // 初始化图表
    initCharts();
    
    // 生成模拟数据
    generateMockData();
});

// 初始化页面
function initPage() {
    // 激活当前页面的导航链接
    updateActiveNavLink(currentSection);
}

// 设置导航栏点击事件
function setNavigationEvents() {
    // 获取所有导航链接
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // 阻止默认跳转
            e.preventDefault();
            
            // 获取目标页面
            const target = this.getAttribute('href').substring(1);
            
            // 切换页面
            switchSection(target);
        });
    });
}

// 切换页面
function switchSection(sectionId) {
    // 隐藏所有内容区域
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.add('d-none');
    });
    
    // 显示目标内容区域
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.remove('d-none');
        currentSection = sectionId;
        
        // 更新导航链接状态
        updateActiveNavLink(sectionId);
        
        // 更新页面标题
        updatePageTitle(sectionId);
    }
}

// 更新激活的导航链接
function updateActiveNavLink(sectionId) {
    // 移除所有导航链接的激活状态
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // 激活目标导航链接
    const targetLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
    if (targetLink) {
        targetLink.classList.add('active');
    }
}

// 更新页面标题
function updatePageTitle(sectionId) {
    const titles = {
        dashboard: '义乌管理系统 - 首页',
        products: '义乌管理系统 - 产品管理',
        orders: '义乌管理系统 - 订单管理',
        customers: '义乌管理系统 - 客户管理',
        reports: '义乌管理系统 - 数据报表'
    };
    
    document.title = titles[sectionId] || '义乌管理系统';
}

// 生成模拟数据
function generateMockData() {
    // 生成最近订单列表
    generateRecentOrders();
    
    // 生成产品列表
    generateProductsTable();
    
    // 生成订单列表
    generateOrdersTable();
    
    // 生成客户列表
    generateCustomersTable();
}

// 生成最近订单列表
function generateRecentOrders() {
    const recentOrdersList = document.getElementById('recentOrders');
    if (!recentOrdersList) return;
    
    // 清空列表
    recentOrdersList.innerHTML = '';
    
    // 获取最近5个订单
    const recentOrders = mockData.orders.slice(0, 5);
    
    // 生成列表项
    recentOrders.forEach(order => {
        const listItem = document.createElement('li');
        listItem.className = 'list-group-item d-flex justify-content-between align-items-center';
        
        const orderInfo = document.createElement('div');
        orderInfo.innerHTML = `
            <div class="font-weight-bold">订单 #${order.id}</div>
            <div class="text-muted small">${order.customerName} - ${order.date}</div>
        `;
        
        const orderAmount = document.createElement('span');
        orderAmount.className = 'badge bg-primary rounded-pill';
        orderAmount.textContent = `¥${order.totalAmount.toFixed(2)}`;
        
        listItem.appendChild(orderInfo);
        listItem.appendChild(orderAmount);
        recentOrdersList.appendChild(listItem);
    });
}

// 生成产品列表
function generateProductsTable() {
    const productsTable = document.getElementById('productsTable');
    if (!productsTable) return;
    
    // 清空表格
    productsTable.innerHTML = '';
    
    // 生成表格行
    mockData.products.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>¥${product.price.toFixed(2)}</td>
            <td>${product.stock}</td>
            <td><span class="badge badge-${getStatusClass(product.status)}">${product.status}</span></td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editProduct(${product.id})">
                    <i class="fa fa-pencil"></i> 编辑
                </button>
                <button class="btn btn-sm btn-danger ms-1" onclick="deleteProduct(${product.id})">
                    <i class="fa fa-trash"></i> 删除
                </button>
            </td>
        `;
        productsTable.appendChild(row);
    });
}

// 生成订单列表
function generateOrdersTable() {
    const ordersTable = document.getElementById('ordersTable');
    if (!ordersTable) return;
    
    // 清空表格
    ordersTable.innerHTML = '';
    
    // 生成表格行
    mockData.orders.forEach(order => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${order.id}</td>
            <td>${order.customerName}</td>
            <td>${order.date}</td>
            <td>¥${order.totalAmount.toFixed(2)}</td>
            <td><span class="badge badge-${getOrderStatusClass(order.status)}">${order.status}</span></td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="viewOrder(${order.id})">
                    <i class="fa fa-eye"></i> 查看
                </button>
                <button class="btn btn-sm btn-warning ms-1" onclick="editOrder(${order.id})">
                    <i class="fa fa-pencil"></i> 编辑
                </button>
            </td>
        `;
        ordersTable.appendChild(row);
    });
}

// 生成客户列表
function generateCustomersTable() {
    const customersTable = document.getElementById('customersTable');
    if (!customersTable) return;
    
    // 清空表格
    customersTable.innerHTML = '';
    
    // 生成表格行
    mockData.customers.forEach(customer => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${customer.id}</td>
            <td>${customer.name}</td>
            <td>${customer.contact}</td>
            <td>${customer.phone}</td>
            <td>${customer.email}</td>
            <td>${customer.address}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editCustomer(${customer.id})">
                    <i class="fa fa-pencil"></i> 编辑
                </button>
                <button class="btn btn-sm btn-danger ms-1" onclick="deleteCustomer(${customer.id})">
                    <i class="fa fa-trash"></i> 删除
                </button>
            </td>
        `;
        customersTable.appendChild(row);
    });
}

// 获取状态样式类
function getStatusClass(status) {
    const statusClasses = {
        '在售': 'success',
        '下架': 'warning',
        '缺货': 'danger'
    };
    return statusClasses[status] || 'secondary';
}

// 获取订单状态样式类
function getOrderStatusClass(status) {
    const statusClasses = {
        '已发货': 'success',
        '处理中': 'info',
        '已付款': 'primary',
        '已取消': 'danger',
        '待付款': 'warning'
    };
    return statusClasses[status] || 'secondary';
}

// 初始化图表
function initCharts() {
    // 初始化销售趋势图表
    initSalesChart();
    
    // 初始化报表图表
    initReportChart();
}

// 初始化销售趋势图表
function initSalesChart() {
    const salesChartCanvas = document.getElementById('salesChart');
    if (!salesChartCanvas) return;
    
    const ctx = salesChartCanvas.getContext('2d');
    
    // 提取数据
    const labels = mockData.salesData.map(item => item.month);
    const salesData = mockData.salesData.map(item => item.sales);
    
    // 创建图表
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: '销售额 (元)',
                data: salesData,
                borderColor: '#007bff',
                backgroundColor: 'rgba(0,123,255,0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '¥' + value.toLocaleString();
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'top'
                }
            }
        }
    });
}

// 初始化报表图表
function initReportChart() {
    const reportChartCanvas = document.getElementById('reportChart');
    if (!reportChartCanvas) return;
    
    const ctx = reportChartCanvas.getContext('2d');
    
    // 提取数据
    const labels = mockData.salesData.slice(-6).map(item => item.month);
    const salesData = mockData.salesData.slice(-6).map(item => item.sales);
    
    // 创建图表
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: '销售额 (元)',
                data: salesData,
                backgroundColor: 'rgba(0,123,255,0.6)',
                borderColor: 'rgba(0,123,255,1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '¥' + value.toLocaleString();
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'top'
                }
            }
        }
    });
}

// 打开添加产品模态框
function openAddProductModal() {
    // 重置表单
    document.getElementById('addProductForm').reset();
    
    // 显示模态框
    const addProductModal = new bootstrap.Modal(document.getElementById('addProductModal'));
    addProductModal.show();
}

// 添加产品
function addProduct() {
    // 获取表单数据
    const productName = document.getElementById('productName').value;
    const productCategory = document.getElementById('productCategory').value;
    const productPrice = parseFloat(document.getElementById('productPrice').value);
    const productStock = parseInt(document.getElementById('productStock').value);
    const productStatus = document.getElementById('productStatus').value;
    
    // 验证表单数据
    if (!productName || !productCategory || isNaN(productPrice) || isNaN(productStock) || !productStatus) {
        alert('请填写完整的产品信息');
        return;
    }
    
    // 创建新产品对象
    const newProduct = {
        id: mockData.products.length + 1,
        name: productName,
        category: productCategory,
        price: productPrice,
        stock: productStock,
        status: productStatus
    };
    
    // 添加到模拟数据
    mockData.products.push(newProduct);
    
    // 更新产品列表
    generateProductsTable();
    
    // 更新产品总数
    document.getElementById('totalProducts').textContent = mockData.products.length.toLocaleString();
    
    // 关闭模态框
    const addProductModal = bootstrap.Modal.getInstance(document.getElementById('addProductModal'));
    addProductModal.hide();
    
    // 显示成功消息
    showAlert('产品添加成功', 'success');
}

// 编辑产品
function editProduct(productId) {
    // 查找产品
    const product = mockData.products.find(p => p.id === productId);
    if (!product) return;
    
    // 显示编辑模态框
    alert(`编辑产品: ${product.name}`);
}

// 删除产品
function deleteProduct(productId) {
    // 确认删除
    if (confirm('确定要删除这个产品吗？')) {
        // 从模拟数据中删除
        mockData.products = mockData.products.filter(p => p.id !== productId);
        
        // 更新产品列表
        generateProductsTable();
        
        // 更新产品总数
        document.getElementById('totalProducts').textContent = mockData.products.length.toLocaleString();
        
        // 显示成功消息
        showAlert('产品删除成功', 'success');
    }
}

// 打开添加订单模态框
function openAddOrderModal() {
    alert('打开添加订单模态框');
}

// 查看订单
function viewOrder(orderId) {
    alert(`查看订单 #${orderId}`);
}

// 编辑订单
function editOrder(orderId) {
    alert(`编辑订单 #${orderId}`);
}

// 打开添加客户模态框
function openAddCustomerModal() {
    alert('打开添加客户模态框');
}

// 编辑客户
function editCustomer(customerId) {
    alert(`编辑客户 #${customerId}`);
}

// 删除客户
function deleteCustomer(customerId) {
    alert(`删除客户 #${customerId}`);
}

// 显示消息提示
function showAlert(message, type = 'info') {
    // 创建消息元素
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.role = 'alert';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    // 添加到页面
    const mainContent = document.querySelector('main');
    mainContent.insertBefore(alertDiv, mainContent.firstChild);
    
    // 3秒后自动关闭
    setTimeout(() => {
        const alert = bootstrap.Alert.getInstance(alertDiv);
        if (alert) {
            alert.close();
        }
    }, 3000);
}

// 退出登录
function logout() {
    if (confirm('确定要退出登录吗？')) {
        alert('已退出登录');
    }
}

// 页面加载完成后，为所有按钮添加点击事件处理
window.addEventListener('load', function() {
    // 为所有未绑定事件的按钮添加处理
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        // 如果按钮没有点击事件处理函数，添加一个默认的
        if (!button.onclick && !button.getAttribute('onclick')) {
            button.addEventListener('click', function() {
                const buttonText = this.textContent.trim();
                if (buttonText) {
                    console.log(`按钮点击: ${buttonText}`);
                }
            });
        }
    });
});