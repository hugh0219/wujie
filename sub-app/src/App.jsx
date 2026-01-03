import { useState, useEffect } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [messageFromMain, setMessageFromMain] = useState('等待主应用消息...');
  const [messageToMain, setMessageToMain] = useState('');
  const [propsData, setPropsData] = useState(null);

  // 获取 wujie 实例
  const getWujie = () => {
    return window.$wujie || window.parent?.$wujie;
  };

  // 向主应用发送消息
  const sendMessageToMain = () => {
    if (messageToMain.trim() && window.__POWERED_BY_WUJIE__) {
      const wujie = getWujie();
      if (wujie && wujie.bus) {
        wujie.bus.$emit('sub-to-main', {
          type: 'message',
          content: messageToMain,
          timestamp: new Date().toLocaleString(),
        });
        setMessageToMain('');
      }
    }
  };

  // 获取 props 数据
  useEffect(() => {
    if (window.__POWERED_BY_WUJIE__) {
      const wujie = getWujie();
      if (wujie && wujie.props) {
        // 使用 setTimeout 避免同步 setState
        setTimeout(() => {
          setPropsData(wujie.props);
        }, 0);
      }
    }
  }, []);

  // 监听主应用发送的消息
  useEffect(() => {
    if (window.__POWERED_BY_WUJIE__) {
      const wujie = getWujie();
      if (wujie && wujie.bus) {
        const handleMainMessage = (data) => {
          setMessageFromMain(
            `收到主应用消息: ${data.content} (${data.timestamp})`
          );
        };

        wujie.bus.$on('main-to-sub', handleMainMessage);

        // 监听 props 变化
        const handlePropsChange = (props) => {
          setPropsData(props);
        };
        wujie.bus.$on('props-change', handlePropsChange);

        return () => {
          wujie.bus.$off('main-to-sub', handleMainMessage);
          wujie.bus.$off('props-change', handlePropsChange);
        };
      }
    }
  }, []);

  return (
    <div className='sub-app'>
      <div className='header'>
        <h1>子应用 (Sub App)</h1>
        <p>这是一个使用 React + Wujie 的子应用</p>
      </div>

      <div className='communication-panel'>
        <div className='communication-section'>
          <h3>📤 向主应用发送消息</h3>
          <div className='input-group'>
            <input
              type='text'
              value={messageToMain}
              onChange={(e) => setMessageToMain(e.target.value)}
              placeholder='输入要发送给主应用的消息'
              onKeyUp={(e) => e.key === 'Enter' && sendMessageToMain()}
            />
            <button onClick={sendMessageToMain}>发送</button>
          </div>
        </div>

        <div className='communication-section'>
          <h3>📥 接收主应用消息</h3>
          <div className='message-display'>{messageFromMain}</div>
        </div>

        <div className='communication-section'>
          <h3>🔗 接收 Props 数据</h3>
          <div className='props-info'>
            {propsData ? (
              <>
                <p>
                  <strong>标题:</strong> {propsData.title}
                </p>
                <p>
                  <strong>计数:</strong> {propsData.count}
                </p>
                <p>
                  <strong>时间:</strong> {propsData.timestamp}
                </p>
              </>
            ) : (
              <p>等待主应用传递 Props...</p>
            )}
          </div>
        </div>
      </div>

      <div className='content'>
        <div className='logo-section'>
          <a href='https://vite.dev' target='_blank' rel='noopener noreferrer'>
            <img src={viteLogo} className='logo' alt='Vite logo' />
          </a>
          <a href='https://react.dev' target='_blank' rel='noopener noreferrer'>
            <img src={reactLogo} className='logo react' alt='React logo' />
          </a>
        </div>
        <div className='card'>
          <button onClick={() => setCount((count) => count + 1)}>
            点击次数: {count}
          </button>
          <p>
            编辑 <code>src/App.jsx</code> 并保存以测试 HMR
          </p>
        </div>
        <p className='read-the-docs'>
          这是一个运行在 Wujie 微前端框架中的 React 子应用
        </p>
      </div>
    </div>
  );
}

export default App;
