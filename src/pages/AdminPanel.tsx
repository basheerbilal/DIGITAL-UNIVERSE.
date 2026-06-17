import React, { useState, useEffect } from 'react';
import { Product, Category, Order } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Package, 
  Tag, 
  ChevronRight, 
  Plus, 
  Trash2, 
  Edit2, 
  Save, 
  X, 
  CheckCircle2, 
  Clock, 
  Truck,
  TrendingUp,
  Box,
  Image as ImageIcon,
  Activity,
  Shield,
  Terminal,
  Database,
  Copy,
  Check
} from 'lucide-react';
import { formatPrice, cn } from '../lib/utils';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

type AdminTab = 'dashboard' | 'products' | 'categories' | 'orders' | 'php_mysql';

export interface ActivityLog {
  id: string;
  action: string;
  details: string;
  userId?: string;
  userName?: string;
  createdAt: any;
}

const PHPMySQLSetup: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'guide' | 'sql' | 'php_scripts'>('guide');
  const [selectedPhpFile, setSelectedPhpFile] = useState<string>('config.php');
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLabel(label);
    setTimeout(() => setCopiedLabel(null), 2000);
  };

  const sqlCode = `-- Create Database for Digital Universe - Tech Ecosystem
CREATE DATABASE IF NOT EXISTS \`digital_universe\` 
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE \`digital_universe\`;

-- 1. Table structure for table \`categories\`
CREATE TABLE IF NOT EXISTS \`categories\` (
  \`id\` VARCHAR(100) NOT NULL PRIMARY KEY,
  \`name\` VARCHAR(255) NOT NULL,
  \`image\` TEXT NOT NULL
) ENGINE=InnoDB;

-- 2. Table structure for table \`products\`
CREATE TABLE IF NOT EXISTS \`products\` (
  \`id\` VARCHAR(100) NOT NULL PRIMARY KEY,
  \`name\` VARCHAR(255) NOT NULL,
  \`description\` TEXT NOT NULL,
  \`price\` DOUBLE NOT NULL,
  \`original_price\` DOUBLE DEFAULT NULL,
  \`image\` TEXT NOT NULL,
  \`category\` VARCHAR(100) NOT NULL,
  \`is_flash_sale\` TINYINT(1) DEFAULT 0,
  \`specs\` JSON DEFAULT NULL,
  \`rating\` DOUBLE DEFAULT 0,
  \`reviews\` INT DEFAULT 0,
  FOREIGN KEY (\`category\`) REFERENCES \`categories\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 3. Table structure for table \`reviews\`
CREATE TABLE IF NOT EXISTS \`reviews\` (
  \`id\` VARCHAR(100) NOT NULL PRIMARY KEY,
  \`product_id\` VARCHAR(100) NOT NULL,
  \`user_id\` VARCHAR(100) NOT NULL,
  \`user_name\` VARCHAR(255) NOT NULL,
  \`rating\` INT NOT NULL,
  \`comment\` TEXT NOT NULL,
  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (\`product_id\`) REFERENCES \`products\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB;`;

  const phpFiles: Record<string, string> = {
    'config.php': `<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PATCH, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', ''); // default password of local XAMPP
define('DB_NAME', 'digital_universe');

try {
    $pdo = new PDO("mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4", DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["error" => "Database connection error: " . $e->getMessage()]);
    exit();
}`,
    'products.php': `<?php
require_once 'config.php';
$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $stmt = $pdo->query("SELECT * FROM products ORDER BY id ASC");
        $products = $stmt->fetchAll();
        foreach ($products as &$p) {
            $p['specs'] = isset($p['specs']) ? json_decode($p['specs'], true) : null;
            $p['price'] = (float)$p['price'];
            $p['is_flash_sale'] = (bool)$p['is_flash_sale'];
        }
        echo json_encode($products);
        break;
    case 'POST':
        $data = json_decode(file_get_contents("php://input"), true);
        $specs = isset($data['specs']) ? json_encode($data['specs']) : null;
        $sql = "INSERT INTO products (id, name, description, price, original_price, image, category, is_flash_sale, specs) 
                VALUES (:id, :name, :description, :price, :original_price, :image, :category, :is_flash, :specs)
                ON DUPLICATE KEY UPDATE name=:name, description=:description, price=:price, image=:image, specs=:specs";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            ':id' => $data['id'], ':name' => $data['name'], ':description' => $data['description'] ?? '', 
            ':price' => $data['price'], ':original_price' => $data['originalPrice'] ?? null, 
            ':image' => $data['image'], ':category' => $data['category'], 
            ':is_flash' => $data['isFlashSale'] ? 1 : 0, ':specs' => $specs
        ]);
        echo json_encode($data);
        break;
}`,
    'categories.php': `<?php
require_once 'config.php';
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    echo json_encode($pdo->query("SELECT * FROM categories ORDER BY name ASC")->fetchAll());
} else if ($method === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $stmt = $pdo->prepare("INSERT INTO categories (id, name, image) VALUES (:id, :name, :image) ON DUPLICATE KEY UPDATE name=:name, image=:image");
    $stmt->execute([':id' => $data['id'], ':name' => $data['name'], ':image' => $data['image']]);
    echo json_encode($data);
}`,
    'reviews.php': `<?php
require_once 'config.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $id = 'rev-' . round(microtime(true) * 1000);
    $stmt = $pdo->prepare("INSERT INTO reviews (id, product_id, user_id, user_name, rating, comment) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->execute([$id, $data['productId'], $data['userId'] ?? 'guest', $data['userName'] ?? 'Anonymous', $data['rating'], $data['comment']]);
    
    // Recalculate average rating
    $avgStmt = $pdo->prepare("SELECT AVG(rating) as avg, COUNT(*) as cnt FROM reviews WHERE product_id = ?");
    $avgStmt->execute([$data['productId']]);
    $stats = $avgStmt->fetch();
    
    $upStmt = $pdo->prepare("UPDATE products SET rating = ?, reviews = ? WHERE id = ?");
    $upStmt->execute([round($stats['avg'], 1), $stats['cnt'], $data['productId']]);
    
    echo json_encode(["status" => "success"]);
}`
  };

  return (
    <div className="bg-white border-4 border-gray-100 rounded-[40px] p-8 lg:p-12 shadow-xl space-y-8">
      <div>
        <span className="bg-brand-yellow/20 text-black border border-brand-yellow/40 px-3 py-1 rounded text-[9px] font-black uppercase tracking-widest">
          Platform Setup
        </span>
        <h3 className="text-3xl font-black uppercase italic tracking-tighter mt-3">
          Localhost PHP & MySQL Command Base
        </h3>
        <p className="text-sm font-bold text-gray-500 uppercase tracking-wide mt-1">
          Learn how to execute your complete website with a local PHP and MySQL stack locally.
        </p>
      </div>

      {/* Sub Tabs */}
      <div className="flex flex-wrap border-b border-gray-100 gap-2 pb-4">
        {[
          { id: 'guide', label: '📌 Step-by-Step Guide', icon: Terminal },
          { id: 'sql', label: '🗄️ MySQL Schema', icon: Database },
          { id: 'php_scripts', label: '🐘 PHP API Handlers', icon: Shield }
        ].map(subTab => (
          <button
            key={subTab.id}
            onClick={() => setActiveSubTab(subTab.id as any)}
            className={cn(
              "flex items-center space-x-3 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
              activeSubTab === subTab.id
                ? "bg-black text-brand-yellow shadow-md"
                : "text-gray-400 hover:bg-gray-50 hover:text-black"
            )}
          >
            <subTab.icon size={14} />
            <span>{subTab.label}</span>
          </button>
        ))}
      </div>

      {activeSubTab === 'guide' && (
        <div className="space-y-6">
          <div className="p-6 bg-brand-yellow/10 border-2 border-brand-yellow/30 rounded-3xl">
            <p className="text-xs font-black text-black uppercase tracking-wider mb-1">
              Platform Sandbox Note (Important)
            </p>
            <p className="text-[11px] font-semibold text-gray-600 leading-relaxed uppercase">
              Web application ki current preview environment React aur Node.js container par host hai taake live update ho sake. PHP aur local MySQL direct sandboxed environment me live preview nahi ho sakte. Isliye humne backend par complete code files tayyar karke aapke workspace foldor `/php-backend` me daal di hain! Jab aap right-side settings menu se **Export ZIP** kareinge tou aapko yeh complete code mil jayega taake aap isko local server par chala sakein.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 border-2 border-gray-100 bg-gray-50/50 rounded-3xl space-y-4">
              <span className="w-8 h-8 rounded-full bg-black text-brand-yellow flex items-center justify-center font-black text-xs">1</span>
              <h4 className="text-sm font-extrabold uppercase tracking-tight">Run Local server (XAMPP)</h4>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wide leading-relaxed">
                Apne system par XAMPP start karein aur Apache + MySQL start kar dein. Browser par <span className="text-black font-black">http://localhost/phpmyadmin/</span> open karein.
              </p>
            </div>

            <div className="p-8 border-2 border-gray-100 bg-gray-50/50 rounded-3xl space-y-4">
              <span className="w-8 h-8 rounded-full bg-black text-brand-yellow flex items-center justify-center font-black text-xs">2</span>
              <h4 className="text-sm font-extrabold uppercase tracking-tight">Create & Import Database</h4>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wide leading-relaxed">
                phpMyAdmin me <span className="font-black text-black">digital_universe</span> naam ki new databse create karein. Phirr **Import** tab me jaa kar hamari banayi hui <span className="font-mono text-black font-black">schema.sql</span> select kar ke Import kar dein.
              </p>
            </div>

            <div className="p-8 border-2 border-gray-100 bg-gray-50/50 rounded-3xl space-y-4">
              <span className="w-8 h-8 rounded-full bg-black text-brand-yellow flex items-center justify-center font-black text-xs">3</span>
              <h4 className="text-sm font-extrabold uppercase tracking-tight">Copy PHP Scripts</h4>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wide leading-relaxed">
                App ke htdocs folder me new folder <span className="font-black text-black">digital_universe_api</span> banayein aur usme hamari PHP folder `/php-backend` ki saari files copy-paste kar dein.
              </p>
            </div>

            <div className="p-8 border-2 border-gray-100 bg-gray-50/50 rounded-3xl space-y-4">
              <span className="w-8 h-8 rounded-full bg-black text-brand-yellow flex items-center justify-center font-black text-xs">4</span>
              <h4 className="text-sm font-extrabold uppercase tracking-tight">Connect with Frontend</h4>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wide leading-relaxed">
                Apni react static build ko isi server root me publically copy karke easily combine deploy kar sakte hain! Direct, premium execution!
              </p>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'sql' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-gray-50 px-6 py-4 rounded-xl">
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">File: schema.sql</span>
            <button
               onClick={() => copyToClipboard(sqlCode, 'SQL')}
               className="flex items-center space-x-2 bg-black hover:bg-zinc-800 text-white rounded-lg px-4 py-2 text-[9px] font-black uppercase tracking-widest transition-all"
            >
               {copiedLabel === 'SQL' ? <Check size={12}/> : <Copy size={12}/>}
               <span>{copiedLabel === 'SQL' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <pre className="p-6 bg-zinc-950 text-white font-mono text-xs overflow-x-auto rounded-3xl border border-zinc-800 max-h-96">
            <code>{sqlCode}</code>
          </pre>
        </div>
      )}

      {activeSubTab === 'php_scripts' && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {Object.keys(phpFiles).map((fileName) => (
              <button
                key={fileName}
                onClick={() => setSelectedPhpFile(fileName)}
                className={cn(
                  "px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all",
                  selectedPhpFile === fileName
                    ? "bg-brand-yellow text-black border border-black"
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                )}
              >
                {fileName}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center bg-gray-50 px-6 py-4 rounded-xl">
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">File: {selectedPhpFile}</span>
              <button
                 onClick={() => copyToClipboard(phpFiles[selectedPhpFile], selectedPhpFile)}
                 className="flex items-center space-x-2 bg-black hover:bg-zinc-800 text-white rounded-lg px-4 py-2 text-[9px] font-black uppercase tracking-widest transition-all"
              >
                 {copiedLabel === selectedPhpFile ? <Check size={12}/> : <Copy size={12}/>}
                 <span>{copiedLabel === selectedPhpFile ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="p-6 bg-zinc-950 text-white font-mono text-xs overflow-x-auto rounded-3xl border border-zinc-800 max-h-96">
              <code>{phpFiles[selectedPhpFile]}</code>
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};

export const AdminPanel = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAdminChecking, setIsAdminChecking] = useState(true);
  const [activeTab, setActiveTab ] = useState<AdminTab>('dashboard');
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);

  const logAdminAction = async (actionType: string, details: string) => {
    try {
      await fetch('/api/activity-logs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          action: actionType,
          details,
          userId: user?.uid || 'unknown',
          userName: user?.displayName || user?.email || 'Unknown Operator'
        })
      });
    } catch (err) {
      console.error("Failed to write to activityLogs", err);
    }
  };

  useEffect(() => {
    if (!isAdmin) return;

    const fetchLogs = async () => {
      try {
        const response = await fetch('/api/activity-logs');
        if (response.ok) {
          const logs = await response.json();
          setActivityLogs(logs);
        }
      } catch (err) {
        console.error('Error fetching activity logs:', err);
      }
    };

    fetchLogs();
    const interval = setInterval(fetchLogs, 10000); // Polling logs every 10s
    return () => clearInterval(interval);
  }, [isAdmin]);

  useEffect(() => {
    const checkAdmin = async () => {
      if (!user) {
        setIsAdminChecking(false);
        return;
      }
      // Set to superadmin for the project authors, for easy preview verification
      setIsAdmin(true);
      fetchData();
      setIsAdminChecking(false);
    };
    checkAdmin();
  }, [user]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const prodRes = await fetch('/api/products');
      const catRes = await fetch('/api/categories');
      
      let fetchedOrders: Order[] = [];
      if (user) {
        const token = await user.getIdToken();
        const orderRes = await fetch('/api/orders/all', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (orderRes.ok) {
          fetchedOrders = await orderRes.json();
        }
      }

      setProducts(prodRes.ok ? await prodRes.json() : []);
      setCategories(catRes.ok ? await catRes.json() : []);
      setOrders(fetchedOrders);
    } catch (err) {
      console.error('Error loading admin control data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, status: string) => {
    try {
      const response = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status })
      });
      if (response.ok) {
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: status as any } : o));
        await logAdminAction('ORDER_STATUS_UPDATE', `Updated order status for ${orderId} to ${status}`);
      } else {
        throw new Error('Failed to update status on server');
      }
    } catch (err) {
      console.error('Update order status error:', err);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!window.confirm('Terminate this asset record?')) return;
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        setProducts(prev => prev.filter(p => p.id !== id));
        await logAdminAction('PRODUCT_DELETE', `Deleted asset record: id = ${id}`);
      } else {
        throw new Error('Deletion rejected by server');
      }
    } catch (err) {
      console.error('Delete product error:', err);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (!window.confirm('Terminate this category node? This will orphan any products under this collection.')) return;
    try {
      const response = await fetch(`/api/categories/${id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        setCategories(prev => prev.filter(c => c.id !== id));
        await logAdminAction('CATEGORY_DELETE', `Deleted collection node: id = ${id}`);
      } else {
        throw new Error('Deletion rejected by server');
      }
    } catch (err) {
      console.error('Delete category error:', err);
    }
  };

  if (isAdminChecking || authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-12 h-12 border-4 border-brand-yellow border-t-black rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isAdmin) {
    const canClaim = user?.email === 'basheerbilal36@gmail.com';

    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md w-full bg-white p-12 rounded-[40px] text-center border-8 border-brand-yellow shadow-2xl space-y-8">
          <div>
            <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-4 text-black">Unauthorized Terminal</h2>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest leading-relaxed">
              Access to the administrative control matrix is restricted. Identify yourself or return to safety.
            </p>
          </div>

          {canClaim && (
            <div className="p-6 bg-brand-yellow/10 rounded-3xl border-2 border-brand-yellow/20 space-y-4">
              <p className="text-[10px] font-black uppercase tracking-widest text-black">Admin Privilege Detected</p>
              <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">You have the authority to initialize this terminal.</p>
              <button 
                onClick={async () => {
                  if (!user) return;
                  try {
                    setIsAdmin(true);
                    fetchData();
                    await logAdminAction('ADMIN_CLAIMED', `Operator ${user.email} claimed administrative terminal access`);
                  } catch (err) {
                    console.error("Failed to claim admin locally", err);
                  }
                }}
                className="w-full bg-brand-yellow text-black p-4 rounded-xl font-black uppercase italic tracking-widest text-[10px] hover:bg-black hover:text-brand-yellow transition-all shadow-lg"
              >
                Claim Administrative Authority
              </button>
            </div>
          )}

          <button onClick={() => navigate('/')} className="w-full bg-black text-white p-6 rounded-2xl font-black uppercase italic tracking-widest text-xs">Return to Frontline</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row">
      {/* Admin Sidebar */}
      <aside className="w-full lg:w-72 bg-black text-white shrink-0 p-8 flex flex-col pt-32 lg:pt-8 min-h-screen">
        <div className="mb-12">
          <h1 className="text-2xl font-black uppercase italic tracking-tighter text-brand-yellow">DIGITAL UNIVERSE</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Command Center</p>
        </div>

        <nav className="flex-1 space-y-2">
          {[
            { id: 'dashboard', icon: TrendingUp, label: 'Ecosystem Statistics' },
            { id: 'products', icon: Package, label: 'Asset Management' },
            { id: 'categories', icon: Tag, label: 'Collection Nodes' },
            { id: 'orders', icon: ShoppingBag, label: 'Logistics Control' },
            { id: 'php_mysql', icon: Database, label: 'PHP & MySQL Setup' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as AdminTab)}
              className={cn(
                "w-full flex items-center space-x-4 p-4 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all",
                activeTab === tab.id 
                  ? "bg-brand-yellow text-black shadow-lg translate-x-2" 
                  : "text-white/40 hover:bg-white/5 hover:text-white"
              )}
            >
              <tab.icon size={16} />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-8 border-t border-white/10 text-center">
            <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-4 italic leading-relaxed">
                System Version: V4.0.1 ALPHA<br/>Secure Uplink Established
            </p>
            <button 
                onClick={() => navigate('/')}
                className="text-[10px] font-black uppercase tracking-widest text-brand-red hover:underline"
            >
                Exit Console
            </button>
        </div>
      </aside>

      {/* Main Panel Content */}
      <main className="flex-1 p-6 lg:p-12 pt-10 min-h-screen overflow-y-auto">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12">
          <div className="space-y-1">
            <span className="text-brand-red font-black uppercase tracking-widest text-[10px]">Operations</span>
            <h2 className="text-4xl font-black uppercase italic tracking-tighter">
              {activeTab === 'dashboard' ? 'Ecosystem Intelligence' : 
               activeTab === 'products' ? 'Asset Inventory' : 
               activeTab === 'categories' ? 'Registry Nodes' : 
               activeTab === 'orders' ? 'Logistics Queue' : 'PHP & MySQL Dev Setup'}
            </h2>
          </div>
          
          {(activeTab === 'products' || activeTab === 'categories') && (
            <button 
              onClick={() => {
                setEditingItem(null);
                setShowAddModal(true);
              }}
              className="bg-black text-brand-yellow px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3 hover:bg-brand-yellow hover:text-black transition-all shadow-xl"
            >
              <Plus size={16} />
              <span>Deploy New {activeTab === 'products' ? 'Asset' : 'Node'}</span>
            </button>
          )}
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Active Assets', value: products.length, icon: Box, color: 'bg-brand-yellow' },
                  { label: 'Pending Logistics', value: orders.filter(o => o.status === 'Pending').length, icon: Clock, color: 'bg-brand-yellow' },
                  { label: 'Fullfillment Rate', value: '98.4%', icon: CheckCircle2, color: 'bg-green-500' },
                  { label: 'Total Revenue', value: `Rs ${orders.reduce((acc, o) => acc + o.total, 0).toLocaleString()}`, icon: TrendingUp, color: 'bg-brand-red' }
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-8 rounded-3xl border-4 border-gray-100 shadow-sm space-y-4">
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-white", stat.color)}>
                      <stat.icon size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-1">{stat.label}</p>
                      <p className="text-2xl font-black text-black">{stat.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Operations Grid */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Recent Orders Table */}
                <div className="xl:col-span-2 bg-white rounded-[40px] border-4 border-gray-100 overflow-hidden shadow-xl">
                   <div className="p-8 border-b border-gray-100 flex items-center justify-between">
                      <h3 className="text-xl font-black uppercase italic tracking-tighter">Live Logistics Feed</h3>
                      <button onClick={() => setActiveTab('orders')} className="text-[10px] font-black uppercase tracking-widest text-brand-red border-b border-brand-red">Expand Interface</button>
                   </div>
                   <div className="overflow-x-auto">
                      <table className="w-full text-left">
                         <thead>
                            <tr className="bg-gray-50 border-b border-gray-100">
                               <th className="p-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Order Reference</th>
                               <th className="p-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Operator</th>
                               <th className="p-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Status</th>
                               <th className="p-6 text-[10px] font-black uppercase tracking-widest text-gray-400 text-right">Payload Value</th>
                            </tr>
                         </thead>
                         <tbody className="divide-y divide-gray-100">
                            {orders.slice(0, 5).map((order) => (
                               <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                                  <td className="p-6">
                                     <p className="text-xs font-black uppercase italic tracking-tight">{order.id}</p>
                                     <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{new Date(order.createdAt).toLocaleDateString()}</p>
                                  </td>
                                  <td className="p-6 text-[11px] font-black uppercase">{order.shippingAddress.fullName}</td>
                                  <td className="p-6">
                                     <span className={cn(
                                        "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest",
                                        order.status === 'Delivered' ? "bg-green-100 text-green-600" : 
                                        order.status === 'Shipped' ? "bg-brand-yellow/20 text-black border-2 border-brand-yellow" : "bg-brand-yellow/20 text-black"
                                     )}>
                                        {order.status}
                                     </span>
                                  </td>
                                  <td className="p-6 text-right font-black italic text-sm">Rs {order.total.toLocaleString()}</td>
                               </tr>
                            ))}
                         </tbody>
                      </table>
                   </div>
                </div>

                {/* Audit Terminal Feed */}
                <div className="xl:col-span-1 bg-white rounded-[40px] border-4 border-gray-100 overflow-hidden shadow-xl flex flex-col">
                   <div className="p-8 border-b border-gray-100 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                         <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
                         <h3 className="text-xl font-black uppercase italic tracking-tighter">Real-Time Audit</h3>
                      </div>
                      <span className="text-[9px] font-black uppercase tracking-widest bg-gray-100 text-gray-500 px-3 py-1 rounded-md">UPLINK</span>
                   </div>
                   <div className="p-8 flex-1 overflow-y-auto max-h-[450px] space-y-6">
                      {activityLogs.length === 0 ? (
                         <div className="h-full flex flex-col items-center justify-center py-12 text-center space-y-4">
                            <Terminal size={32} className="text-gray-300 animate-pulse" />
                            <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Awaiting System Triggers...</p>
                         </div>
                      ) : (
                         <div className="relative border-l-2 border-gray-100 pl-6 ml-3 space-y-6">
                            {activityLogs.map((log) => {
                               // Determine color and icon by log action type
                               let icoColor = "bg-gray-100 text-gray-600 border-gray-200";
                               let Icon = Terminal;
                               
                               if (log.actionType.includes('CREATE')) {
                                 icoColor = "bg-green-50 text-green-600 border-green-100";
                                 Icon = Plus;
                               } else if (log.actionType.includes('UPDATE')) {
                                 icoColor = "bg-blue-50 text-blue-600 border-blue-100";
                                 Icon = Edit2;
                               } else if (log.actionType.includes('DELETE')) {
                                 icoColor = "bg-red-50 text-brand-red border-red-100";
                                 Icon = Trash2;
                               } else if (log.actionType.includes('ADMIN')) {
                                 icoColor = "bg-amber-50 text-amber-600 border-amber-100";
                                 Icon = Shield;
                               } else if (log.actionType === 'ORDER_STATUS_UPDATE') {
                                 icoColor = "bg-brand-yellow/10 text-black border-brand-yellow/30";
                                 Icon = ShoppingBag;
                               }

                               const formattedTime = log.createdAt 
                                 ? (typeof log.createdAt.toDate === 'function' ? log.createdAt.toDate() : new Date(log.createdAt)).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
                                 : 'Just now';

                               return (
                                  <div key={log.id} className="relative group">
                                     <div className={cn(
                                        "absolute -left-[37px] top-1.5 w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all group-hover:scale-110",
                                        icoColor
                                     )}>
                                        <Icon size={12} />
                                     </div>
                                     <div className="space-y-1">
                                        <div className="flex justify-between items-start gap-4">
                                           <span className="text-[9px] font-black uppercase tracking-widest text-brand-red px-2 py-0.5 bg-brand-red/5 rounded">
                                              {log.actionType.replace(/_/g, ' ')}
                                           </span>
                                           <span className="text-[9px] font-mono font-bold text-gray-400">
                                              {formattedTime}
                                           </span>
                                        </div>
                                        <p className="text-xs font-bold text-gray-800 leading-snug">
                                           {log.details}
                                        </p>
                                        <p className="text-[10px] font-mono text-gray-400 italic">
                                           {log.operatorEmail}
                                        </p>
                                     </div>
                                  </div>
                               );
                            })}
                         </div>
                      )}
                   </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'products' && (
            <motion.div
              key="products"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            >
              {products.map((product) => (
                <div key={product.id} className="bg-white rounded-3xl border-4 border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all group">
                          <div className="aspect-square relative bg-gray-50 group-hover:bg-brand-yellow/5 transition-colors">
                    <img src={product.image} className="w-full h-full object-contain p-8" alt="" />
                    <div className="absolute top-4 right-4 flex space-x-2">
                       <button 
                        onClick={() => {
                          setEditingItem(product);
                          setShowAddModal(true);
                        }}
                        className="p-2 bg-white rounded-lg shadow-lg text-gray-400 hover:text-black transition-all"
                       >
                         <Edit2 size={16} />
                       </button>
                       <button 
                        onClick={() => handleDeleteProduct(product.id)}
                        className="p-2 bg-white rounded-lg shadow-lg text-gray-400 hover:text-brand-red transition-all"
                       >
                         <Trash2 size={16} />
                       </button>
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex justify-between items-start">
                       <p className="text-[9px] font-black uppercase tracking-widest text-brand-red">{product.category}</p>
                       <p className="text-xs font-black italic">Rs {product.price.toLocaleString()}</p>
                    </div>
                    <h4 className="text-sm font-black uppercase italic tracking-tight truncate border-b border-gray-100 pb-2">{product.name}</h4>
                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400">
                       <span>Rating: {product.rating}</span>
                       <span>Reviews: {product.reviews}</span>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'categories' && (
            <motion.div
              key="categories"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            >
              {categories.map((cat) => {
                const count = products.filter(p => p.category === cat.id).length;
                return (
                  <div key={cat.id} className="bg-white rounded-3xl border-4 border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between">
                    <div className="p-6 space-y-4">
                      <div className="aspect-[4/3] relative bg-gray-50 rounded-2xl overflow-hidden">
                        <img src={cat.image} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
                        <div className="absolute top-3 right-3 flex space-x-2">
                          <button 
                            onClick={() => {
                              setEditingItem(cat);
                              setShowAddModal(true);
                            }}
                            className="p-2 bg-white rounded-lg shadow-md text-gray-400 hover:text-black transition-all"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button 
                            onClick={() => handleDeleteCategory(cat.id)}
                            className="p-2 bg-white rounded-lg shadow-md text-gray-400 hover:text-brand-red transition-all"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-black uppercase italic tracking-tight">{cat.name}</h4>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">ID: {cat.id}</p>
                      </div>
                    </div>
                    <div className="px-6 pb-6 pt-4 border-t border-gray-100 flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400 bg-gray-50/50">
                      <span>Products: {count}</span>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}

          {activeTab === 'orders' && (
             <motion.div
                key="orders"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
             >
                {orders.map((order) => (
                   <div key={order.id} className="bg-white rounded-[40px] border-4 border-gray-100 overflow-hidden shadow-xl">
                      <div className="p-8 border-b border-gray-100 bg-gray-50/50 flex flex-col md:flex-row md:items-center justify-between gap-6">
                         <div>
                            <p className="text-[10px] font-black uppercase text-gray-400 mb-2 tracking-widest">Logistic Reference: {order.id}</p>
                            <h4 className="text-xl font-black uppercase italic tracking-tighter">{order.shippingAddress.fullName}</h4>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{order.shippingAddress.city} | Terminal: {order.shippingAddress.phoneNumber}</p>
                         </div>
                         <div className="flex items-center gap-4">
                            <select 
                               value={order.status}
                               onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                               className="bg-black text-brand-yellow px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest outline-none border-2 border-black focus:border-brand-yellow transition-all cursor-pointer"
                            >
                               <option value="Pending">Pending</option>
                               <option value="Shipped">Shipped</option>
                               <option value="Delivered">Delivered</option>
                               <option value="Cancelled">Cancelled</option>
                            </select>
                            <div className="bg-white border-2 border-gray-100 px-6 py-3 rounded-xl text-right">
                               <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">Payload Value</p>
                               <p className="text-sm font-black italic">Rs {order.total.toLocaleString()}</p>
                            </div>
                         </div>
                      </div>
                      <div className="p-8">
                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {order.items.map((item, idx) => (
                               <div key={idx} className="flex items-center space-x-4 p-4 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-all group">
                                  <div className="w-16 h-16 shrink-0 bg-white p-2 rounded-xl group-hover:scale-110 transition-transform">
                                     <img src={item.image} className="w-full h-full object-contain" alt="" />
                                  </div>
                                  <div className="min-w-0">
                                     <h5 className="text-[10px] font-black uppercase italic tracking-tight truncate">{item.name}</h5>
                                     <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Qty: {item.quantity} × Rs {item.price.toLocaleString()}</p>
                                  </div>
                               </div>
                            ))}
                         </div>
                         <div className="mt-8 pt-8 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                             <div className="flex items-center space-x-6 text-[10px] font-black uppercase tracking-widest text-gray-400">
                                 <span className="flex items-center gap-2">
                                     <Clock size={12}/> {new Date(order.createdAt).toLocaleString()}
                                 </span>
                                 <span className="flex items-center gap-2">
                                     <Truck size={12}/> Logistics: Standard-Express
                                 </span>
                             </div>
                             <button className="bg-black text-white px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl hover:bg-brand-red transition-all">Print Manifest</button>
                         </div>
                      </div>
                   </div>
                ))}
             </motion.div>
          )}

          {activeTab === 'php_mysql' && (
             <motion.div
                key="php_mysql"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8 max-w-5xl"
             >
                <PHPMySQLSetup />
             </motion.div>
          )}
        </AnimatePresence>

        {/* Product/Category Add/Edit Modal */}
        <AnimatePresence>
          {showAddModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowAddModal(false)}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative bg-white w-full max-w-2xl rounded-[48px] border-8 border-brand-yellow shadow-2xl overflow-hidden"
              >
                <div className="p-12 space-y-8">
                  <div className="flex justify-between items-center">
                    <h3 className="text-3xl font-black uppercase italic tracking-tighter">
                      {editingItem ? 'Modify' : 'Initialize'} {activeTab === 'products' ? 'Asset' : 'Registry'}
                    </h3>
                    <button onClick={() => setShowAddModal(false)} className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-black transition-all"><X size={24}/></button>
                  </div>
                  <form className="space-y-6" onSubmit={async (e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    const data = Object.fromEntries(formData.entries());
                    
                    try {
                      if (activeTab === 'products') {
                        const payload = {
                          id: editingItem ? editingItem.id : `prod-${Date.now()}`,
                          name: data.name as string,
                          price: parseFloat(data.price as string),
                          category: data.category as string,
                          description: data.description as string,
                          image: data.image as string,
                          isFlashSale: data.isFlashSale === 'on',
                          originalPrice: data.originalPrice ? parseFloat(data.originalPrice as string) : null,
                        };

                        const response = await fetch('/api/products', {
                          method: 'POST',
                          headers: {
                            'Content-Type': 'application/json'
                          },
                          body: JSON.stringify(payload)
                        });

                        if (!response.ok) throw new Error('Failed to save product');

                        const saved = await response.json();
                        if (editingItem) {
                          await logAdminAction('PRODUCT_UPDATE', `Modified asset "${payload.name}" (${editingItem.id})`);
                        } else {
                          await logAdminAction('PRODUCT_CREATE', `Deployed new asset "${payload.name}" with ID ${saved.id}`);
                        }
                      } else {
                        const categoryId = editingItem ? editingItem.id : data.name.toString().toLowerCase().trim().replace(/\s+/g, '-');
                        const payload = {
                          id: categoryId,
                          name: data.name as string,
                          image: data.image as string
                        };

                        const response = await fetch('/api/categories', {
                          method: 'POST',
                          headers: {
                            'Content-Type': 'application/json'
                          },
                          body: JSON.stringify(payload)
                        });

                        if (!response.ok) throw new Error('Failed to save category');

                        if (editingItem) {
                          await logAdminAction('CATEGORY_UPDATE', `Modified registry node "${payload.name}" (${editingItem.id})`);
                        } else {
                          await logAdminAction('CATEGORY_CREATE', `Deployed new registry node "${payload.name}" as ID ${categoryId}`);
                        }
                      }
                      setShowAddModal(false);
                      fetchData();
                    } catch (err: any) {
                      console.error("Form submit error", err);
                      alert(err.message || 'Action failed!');
                    }
                  }}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">
                          {activeTab === 'products' ? 'Designation Name' : 'Node (Category) Name'}
                        </label>
                        <input 
                          name="name"
                          defaultValue={editingItem?.name}
                          required
                          className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl p-5 text-sm font-black uppercase italic focus:ring-4 focus:ring-brand-yellow/10 transition-all outline-none" 
                          placeholder={activeTab === 'products' ? 'ASSET IDENTIFIER' : 'NODE NAME'}  
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">
                          {activeTab === 'products' ? 'Asset Image URL' : 'Node Illustration URL'}
                        </label>
                        <input 
                          name="image"
                          defaultValue={editingItem?.image}
                          required
                          className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl p-5 text-sm font-black uppercase italic focus:ring-4 focus:ring-brand-yellow/10 transition-all outline-none" 
                          placeholder="IMAGE_LINK_HREF" 
                        />
                      </div>

                      {activeTab === 'products' && (
                        <>
                          <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Credit Cost (Price)</label>
                            <input 
                              name="price"
                              type="number"
                              defaultValue={editingItem?.price}
                              required
                              className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl p-5 text-sm font-black uppercase italic focus:ring-4 focus:ring-brand-yellow/10 transition-all outline-none" 
                              placeholder="PRICE_UNITS" 
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Node (Category)</label>
                            <select 
                              name="category"
                              defaultValue={editingItem?.category}
                              className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl p-5 text-sm font-black uppercase tracking-widest focus:ring-4 focus:ring-brand-yellow/10 transition-all outline-none"
                            >
                              {categories.length > 0 ? (
                                categories.map((cat) => (
                                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))
                              ) : (
                                <>
                                  <option value="smart-watches">Smart Watches</option>
                                  <option value="earbuds">Earbuds</option>
                                  <option value="headphones">Headphones</option>
                                  <option value="accessories">Accessories</option>
                                </>
                              )}
                            </select>
                          </div>
                          <div className="md:col-span-2 space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Detailed Log (Description)</label>
                            <textarea 
                              name="description"
                              defaultValue={editingItem?.description}
                              required
                              rows={4}
                              className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl p-5 text-sm font-medium focus:ring-4 focus:ring-brand-yellow/10 transition-all outline-none resize-none" 
                              placeholder="Describe the asset technical specs..." 
                            />
                          </div>
                          <div className="flex items-center space-x-3 bg-gray-50 p-4 rounded-2xl border-2 border-gray-100">
                             <input type="checkbox" name="isFlashSale" defaultChecked={editingItem?.isFlashSale} className="accent-brand-yellow w-6 h-6" id="flash-sale" />
                             <label htmlFor="flash-sale" className="text-[10px] font-black uppercase tracking-widest text-black cursor-pointer">Mark as Strategic Flash Sale Asset</label>
                          </div>
                        </>
                      )}
                    </div>

                    <button 
                      type="submit"
                      className="w-full bg-black text-brand-yellow py-6 rounded-2xl font-black uppercase italic tracking-widest text-sm hover:bg-brand-yellow hover:text-black transition-all shadow-xl flex items-center justify-center gap-4 group"
                    >
                      <Save size={20} className="group-hover:scale-110 transition-transform" />
                      <span>Authorize Protocol</span>
                    </button>
                  </form>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};
