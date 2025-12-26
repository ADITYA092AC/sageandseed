import { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  Lock,
  Newspaper,
  BookOpen,
  Settings,
  Plus,
  Pencil,
  Trash2,
  Mail,
  LogOut,
  Sparkles,
  MessageSquare
} from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const AdminLogin = ({ onLogin }) => {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await axios.post(`${API}/admin/login`, { password });
      if (response.data.success) {
        sessionStorage.setItem("adminAuth", "true");
        onLogin();
      }
    } catch (err) {
      setError("Invalid password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4" data-testid="admin-login-page">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl">Admin Access</CardTitle>
          <CardDescription>Enter your password to access the admin panel</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Input
                type="password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="rounded-xl"
                data-testid="admin-password-input"
              />
              {error && <p className="text-destructive text-sm">{error}</p>}
            </div>
            <Button
              type="submit"
              className="w-full rounded-full btn-primary"
              disabled={loading}
              data-testid="admin-login-btn"
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

const AdminDashboard = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState("news");
  const [news, setNews] = useState([]);
  const [research, setResearch] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [formData, setFormData] = useState({});

  const fetchData = async () => {
    setLoading(true);
    try {
      const [newsRes, researchRes, contactsRes, settingsRes] = await Promise.all([
        axios.get(`${API}/news`),
        axios.get(`${API}/research`),
        axios.get(`${API}/contact`),
        axios.get(`${API}/settings`)
      ]);
      setNews(newsRes.data);
      setResearch(researchRes.data);
      setContacts(contactsRes.data);
      setSettings(settingsRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("adminAuth");
    onLogout();
  };

  // News CRUD
  const openNewsDialog = (item = null) => {
    setEditItem(item);
    setFormData(item || { title: "", content: "", source: "", date: new Date().toISOString().split("T")[0], category: "news" });
    setDialogOpen(true);
  };

  const saveNews = async () => {
    try {
      if (editItem?.id) {
        await axios.put(`${API}/news/${editItem.id}`, formData);
        toast.success("Article updated successfully");
      } else {
        await axios.post(`${API}/news`, formData);
        toast.success("Article created successfully");
      }
      setDialogOpen(false);
      fetchData();
    } catch (error) {
      toast.error("Failed to save article");
    }
  };

  const deleteNews = async (id) => {
    if (!window.confirm("Are you sure you want to delete this article?")) return;
    try {
      await axios.delete(`${API}/news/${id}`);
      toast.success("Article deleted");
      fetchData();
    } catch (error) {
      toast.error("Failed to delete article");
    }
  };

  // Research CRUD
  const openResearchDialog = (item = null) => {
    setEditItem(item);
    setFormData(item || { title: "", authors: "", abstract: "", link: "", date: new Date().toISOString().split("T")[0], category: "research" });
    setDialogOpen(true);
  };

  const saveResearch = async () => {
    try {
      if (editItem?.id) {
        await axios.put(`${API}/research/${editItem.id}`, formData);
        toast.success("Paper updated successfully");
      } else {
        await axios.post(`${API}/research`, formData);
        toast.success("Paper added successfully");
      }
      setDialogOpen(false);
      fetchData();
    } catch (error) {
      toast.error("Failed to save paper");
    }
  };

  const deleteResearch = async (id) => {
    if (!window.confirm("Are you sure you want to delete this paper?")) return;
    try {
      await axios.delete(`${API}/research/${id}`);
      toast.success("Paper deleted");
      fetchData();
    } catch (error) {
      toast.error("Failed to delete paper");
    }
  };

  // Settings
  const saveSettings = async () => {
    try {
      await axios.put(`${API}/settings`, settings);
      toast.success("Settings updated successfully");
    } catch (error) {
      toast.error("Failed to update settings");
    }
  };

  return (
    <div className="min-h-screen bg-muted/30" data-testid="admin-dashboard">
      {/* Header */}
      <header className="bg-foreground text-white py-4 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold font-serif">Sage & Seed</h1>
              <p className="text-xs text-white/70">Admin Panel</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout} className="text-white border-white/30 hover:bg-white/10" data-testid="admin-logout-btn">
            <LogOut className="w-4 h-4 mr-2" /> Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full max-w-xl grid-cols-4 mb-8">
            <TabsTrigger value="news" data-testid="admin-news-tab">
              <Newspaper className="w-4 h-4 mr-2" /> News
            </TabsTrigger>
            <TabsTrigger value="research" data-testid="admin-research-tab">
              <BookOpen className="w-4 h-4 mr-2" /> Research
            </TabsTrigger>
            <TabsTrigger value="contacts" data-testid="admin-contacts-tab">
              <MessageSquare className="w-4 h-4 mr-2" /> Messages
            </TabsTrigger>
            <TabsTrigger value="settings" data-testid="admin-settings-tab">
              <Settings className="w-4 h-4 mr-2" /> Settings
            </TabsTrigger>
          </TabsList>

          {/* News Tab */}
          <TabsContent value="news">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>News Articles</CardTitle>
                  <CardDescription>Manage news and updates</CardDescription>
                </div>
                <Button onClick={() => openNewsDialog()} className="rounded-full btn-primary" data-testid="add-news-btn">
                  <Plus className="w-4 h-4 mr-2" /> Add Article
                </Button>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="flex justify-center py-8"><div className="spinner"></div></div>
                ) : news.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No news articles yet.</p>
                ) : (
                  <div className="space-y-4">
                    {news.map((article) => (
                      <div key={article.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-xl" data-testid={`news-item-${article.id}`}>
                        <div>
                          <h4 className="font-medium">{article.title}</h4>
                          <p className="text-sm text-muted-foreground">{article.date} {article.source && `| ${article.source}`}</p>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" onClick={() => openNewsDialog(article)} data-testid={`edit-news-${article.id}`}>
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button variant="destructive" size="sm" onClick={() => deleteNews(article.id)} data-testid={`delete-news-${article.id}`}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* News Dialog */}
            <Dialog open={dialogOpen && activeTab === "news"} onOpenChange={setDialogOpen}>
              <DialogContent className="max-w-lg">
                <DialogHeader>
                  <DialogTitle>{editItem?.id ? "Edit Article" : "Add New Article"}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Title</label>
                    <Input
                      value={formData.title || ""}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Article title"
                      data-testid="news-title-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Date</label>
                    <Input
                      type="date"
                      value={formData.date || ""}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      data-testid="news-date-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Source (optional)</label>
                    <Input
                      value={formData.source || ""}
                      onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                      placeholder="News source"
                      data-testid="news-source-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Content</label>
                    <Textarea
                      value={formData.content || ""}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      placeholder="Article content"
                      rows={5}
                      data-testid="news-content-input"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                  <Button onClick={saveNews} className="btn-primary" data-testid="save-news-btn">Save</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </TabsContent>

          {/* Research Tab */}
          <TabsContent value="research">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Research Papers</CardTitle>
                  <CardDescription>Manage research papers and articles</CardDescription>
                </div>
                <Button onClick={() => openResearchDialog()} className="rounded-full btn-primary" data-testid="add-research-btn">
                  <Plus className="w-4 h-4 mr-2" /> Add Paper
                </Button>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="flex justify-center py-8"><div className="spinner"></div></div>
                ) : research.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No research papers yet.</p>
                ) : (
                  <div className="space-y-4">
                    {research.map((paper) => (
                      <div key={paper.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-xl" data-testid={`research-item-${paper.id}`}>
                        <div>
                          <h4 className="font-medium">{paper.title}</h4>
                          <p className="text-sm text-muted-foreground">{paper.authors} | {paper.date}</p>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" onClick={() => openResearchDialog(paper)} data-testid={`edit-research-${paper.id}`}>
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button variant="destructive" size="sm" onClick={() => deleteResearch(paper.id)} data-testid={`delete-research-${paper.id}`}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Research Dialog */}
            <Dialog open={dialogOpen && activeTab === "research"} onOpenChange={setDialogOpen}>
              <DialogContent className="max-w-lg">
                <DialogHeader>
                  <DialogTitle>{editItem?.id ? "Edit Paper" : "Add New Paper"}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Title</label>
                    <Input
                      value={formData.title || ""}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Paper title"
                      data-testid="research-title-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Authors</label>
                    <Input
                      value={formData.authors || ""}
                      onChange={(e) => setFormData({ ...formData, authors: e.target.value })}
                      placeholder="Author names"
                      data-testid="research-authors-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Date</label>
                    <Input
                      type="date"
                      value={formData.date || ""}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      data-testid="research-date-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Link (optional)</label>
                    <Input
                      value={formData.link || ""}
                      onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                      placeholder="https://..."
                      data-testid="research-link-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Abstract</label>
                    <Textarea
                      value={formData.abstract || ""}
                      onChange={(e) => setFormData({ ...formData, abstract: e.target.value })}
                      placeholder="Paper abstract"
                      rows={5}
                      data-testid="research-abstract-input"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                  <Button onClick={saveResearch} className="btn-primary" data-testid="save-research-btn">Save</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </TabsContent>

          {/* Contacts Tab */}
          <TabsContent value="contacts">
            <Card>
              <CardHeader>
                <CardTitle>Contact Messages</CardTitle>
                <CardDescription>Messages from website visitors</CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="flex justify-center py-8"><div className="spinner"></div></div>
                ) : contacts.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No messages yet.</p>
                ) : (
                  <div className="space-y-4">
                    {contacts.map((contact) => (
                      <Card key={contact.id} className="bg-muted/30" data-testid={`contact-item-${contact.id}`}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="font-medium">{contact.name}</h4>
                              <p className="text-sm text-muted-foreground">{contact.email}</p>
                            </div>
                            <span className="text-xs text-muted-foreground">
                              {new Date(contact.created_at).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="font-medium text-sm text-primary mb-1">{contact.subject}</p>
                          <p className="text-sm text-muted-foreground">{contact.message}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Site Settings</CardTitle>
                <CardDescription>Configure website information</CardDescription>
              </CardHeader>
              <CardContent>
                {loading || !settings ? (
                  <div className="flex justify-center py-8"><div className="spinner"></div></div>
                ) : (
                  <div className="space-y-6 max-w-xl">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Contact Email</label>
                      <Input
                        value={settings.email || ""}
                        onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                        placeholder="Contact email"
                        data-testid="settings-email-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Phone (optional)</label>
                      <Input
                        value={settings.phone || ""}
                        onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                        placeholder="Phone number"
                        data-testid="settings-phone-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Address (optional)</label>
                      <Textarea
                        value={settings.address || ""}
                        onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                        placeholder="Physical address"
                        rows={3}
                        data-testid="settings-address-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">App URL</label>
                      <Input
                        value={settings.app_url || ""}
                        onChange={(e) => setSettings({ ...settings, app_url: e.target.value })}
                        placeholder="https://..."
                        data-testid="settings-appurl-input"
                      />
                    </div>
                    <Button onClick={saveSettings} className="btn-primary" data-testid="save-settings-btn">
                      Save Settings
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

const AdminPage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const auth = sessionStorage.getItem("adminAuth");
    if (auth === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;
  }

  return <AdminDashboard onLogout={() => setIsAuthenticated(false)} />;
};

export default AdminPage;