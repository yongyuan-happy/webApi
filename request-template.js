/**
 * 通用请求模板
 * 支持 GET, POST, PUT, DELETE 等常用请求方法
 */

class RequestTemplate {
    constructor(baseURL = '', timeout = 10000) {
        this.baseURL = baseURL;
        this.timeout = timeout;
        this.defaultHeaders = {
            'Content-Type': 'application/json',
        };
    }

    // 设置默认请求头
    setDefaultHeaders(headers) {
        this.defaultHeaders = { ...this.defaultHeaders, ...headers };
    }

    // 通用请求方法
    async request(url, options = {}) {
        const {
            method = 'GET',
            headers = {},
            body,
            timeout = this.timeout,
            ...otherOptions
        } = options;

        const config = {
            method,
            headers: { ...this.defaultHeaders, ...headers },
            timeout,
            ...otherOptions,
        };

        // 处理请求体
        if (body && method !== 'GET') {
            if (config.headers['Content-Type'] === 'application/json') {
                config.body = JSON.stringify(body);
            } else {
                config.body = body;
            }
        }

        const fullURL = this.baseURL + url;

        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), timeout);

            const response = await fetch(fullURL, {
                ...config,
                signal: controller.signal,
            });

            clearTimeout(timeoutId);

            // 检查响应状态
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
            }

            // 根据响应类型解析数据
            const contentType = response.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
                return await response.json();
            } else {
                return await response.text();
            }
        } catch (error) {
            if (error.name === 'AbortError') {
                throw new Error('请求超时');
            }
            throw error;
        }
    }

    // GET 请求
    async get(url, params = {}, options = {}) {
        const queryString = new URLSearchParams(params).toString();
        const fullURL = queryString ? `${url}?${queryString}` : url;
        return this.request(fullURL, { method: 'GET', ...options });
    }

    // POST 请求
    async post(url, data = {}, options = {}) {
        return this.request(url, { method: 'POST', body: data, ...options });
    }

    // PUT 请求
    async put(url, data = {}, options = {}) {
        return this.request(url, { method: 'PUT', body: data, ...options });
    }

    // DELETE 请求
    async delete(url, options = {}) {
        return this.request(url, { method: 'DELETE', ...options });
    }

    // PATCH 请求
    async patch(url, data = {}, options = {}) {
        return this.request(url, { method: 'PATCH', body: data, ...options });
    }

    // 文件上传
    async upload(url, file, options = {}) {
        const formData = new FormData();
        formData.append('file', file);

        return this.request(url, {
            method: 'POST',
            body: formData,
            headers: {
                // 不设置 Content-Type，让浏览器自动设置
                ...this.defaultHeaders,
                'Content-Type': undefined,
            },
            ...options,
        });
    }

    // 下载文件
    async download(url, filename, options = {}) {
        const response = await this.request(url, { ...options });
        
        // 创建下载链接
        const blob = new Blob([response]);
        const downloadUrl = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(downloadUrl);
    }
}

// 创建默认实例
const request = new RequestTemplate();

// 使用示例
async function examples() {
    try {
        // GET 请求示例
        const users = await request.get('/api/users', { page: 1, limit: 10 });
        console.log('用户列表:', users);

        // POST 请求示例
        const newUser = await request.post('/api/users', {
            name: '张三',
            email: 'zhangsan@example.com'
        });
        console.log('创建用户:', newUser);

        // PUT 请求示例
        const updatedUser = await request.put('/api/users/1', {
            name: '李四',
            email: 'lisi@example.com'
        });
        console.log('更新用户:', updatedUser);

        // DELETE 请求示例
        await request.delete('/api/users/1');
        console.log('删除用户成功');

        // 带认证的请求
        const authRequest = new RequestTemplate('https://api.example.com');
        authRequest.setDefaultHeaders({
            'Authorization': 'Bearer your-token-here'
        });

        const protectedData = await authRequest.get('/protected/data');
        console.log('受保护的数据:', protectedData);

    } catch (error) {
        console.error('请求失败:', error.message);
    }
}

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { RequestTemplate, request };
} else {
    window.RequestTemplate = RequestTemplate;
    window.request = request;
}