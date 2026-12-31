"use client";

import { useEffect, useRef, useState } from "react";

const DEFAULT_SETTINGS = {
  eyebrow: "Global Insights",
  title: "The Gazette",
  subtitle: "Business insight and leadership from Dr. Nittin K.A.",
  heroImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=90",
  featureTitle: "The DNA of a Global Empire",
  featureText: "Leadership, enterprise and the long view behind a global business ecosystem.",
  showHero: true,
  showFeature: true,
  showArchive: true,
  paper: "#ffffff",
  ink: "#191919",
  gold: "#a98232",
  layout: "grid",
};

const POST_SECTIONS = ["Blog", "Article", "News", "Gallery", "Reward"];

const DEFAULT_ARTICLES = [
  { id: "1", slug: "the-dna-of-a-global-empire", title: "The DNA of a Global Empire", category: "Insights", date: "May 10, 2026", excerpt: "Leadership, enterprise and the long view behind a global business ecosystem.", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85" },
  { id: "2", slug: "real-estate-tokenization-the-2026-shift", title: "Real Estate Tokenization: The 2026 Shift", category: "Business", date: "May 12, 2026", excerpt: "How real assets are becoming more accessible to global investors.", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85" },
  { id: "3", slug: "education-equity-the-academys-mission", title: "Education Equity: The Academy's Mission", category: "Academy", date: "May 15, 2026", excerpt: "Building learning opportunities that prepare the next generation.", image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=85" },
  { id: "4", slug: "philanthropy-as-a-strategic-pillar", title: "Philanthropy as a Strategic Pillar", category: "Foundation", date: "May 18, 2026", excerpt: "A practical approach to creating measurable community impact.", image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85" },
  { id: "5", slug: "strategic-consulting-in-emerging-hubs", title: "Strategic Consulting in Emerging Hubs", category: "Services", date: "May 20, 2026", excerpt: "The decisions and relationships that shape international expansion.", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85" },
  { id: "6", slug: "the-art-of-visionary-patience", title: "The Art of Visionary Patience", category: "Leadership", date: "May 22, 2026", excerpt: "Why durable leadership values conviction, timing and perspective.", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85" },
];

const EMPTY_POST = {
  title: "",
  slug: "",
  category: "Insights",
  section: "Blog",
  sections: ["Blog"],
  date: "",
  excerpt: "",
  recognitionText: "",
  galleryImages: [],
  image: "",
  content: "",
  author: "ONEXNEWS Desk",
  tags: "",
  featured: false,
  status: "Draft",
};

function getPostSections(post) {
  return Array.isArray(post.sections)
    ? post.sections
    : [post.section || "Blog"];
}

function createSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/['â€™]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [adminToken, setAdminToken] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState("posts");
  const [posts, setPosts] = useState([]);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [homepageContent, setHomepageContent] = useState(null);
  const [homepageError, setHomepageError] = useState("");
  const [homepageNotice, setHomepageNotice] = useState("");
  const [homepageSaving, setHomepageSaving] = useState(false);
  const [linkedinPostLink, setLinkedinPostLink] = useState("");
  const [draft, setDraft] = useState(EMPTY_POST);
  const [editingId, setEditingId] = useState(null);
  const [saved, setSaved] = useState(false);
  const [postListSection, setPostListSection] = useState("All");
  const [editorError, setEditorError] = useState("");
  const contentEditorRef = useRef(null);

  useEffect(() => {
    const token = sessionStorage.getItem("onex-admin-token") || "";
    setAdminToken(token);
    setAuthenticated(Boolean(token));
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    const headers = { "x-admin-token": adminToken };
    Promise.all([
      fetch("/api/admin/posts", { headers }).then((response) => response.ok ? response.json() : []),
      fetch("/api/blog/settings").then((response) => response.ok ? response.json() : DEFAULT_SETTINGS),
    ]).then(([serverPosts, serverSettings]) => {
      if (serverPosts.length) setPosts(serverPosts);
      setSettings({ ...DEFAULT_SETTINGS, ...serverSettings });
    }).catch(() => {});
  }, [authenticated, adminToken]);

  useEffect(() => {
    if (!authenticated) return undefined;
    let active = true;
    fetch("/api/admin/homepage", { headers: { "x-admin-token": adminToken } })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Could not load homepage settings.");
        if (active) setHomepageContent(result);
      })
      .catch((error) => {
        if (active) setHomepageError(error.message || "Could not load homepage settings.");
      });
    return () => {
      active = false;
    };
  }, [authenticated, adminToken]);

  const submitLogin = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!response.ok) {
        setLoginError(response.status === 401 ? "Incorrect admin password." : "Admin login is unavailable.");
        return;
      }
      const result = await response.json();
      sessionStorage.setItem("onex-admin-token", result.token);
      setAdminToken(result.token);
      setAuthenticated(true);
      setLoginError("");
    } catch {
      setLoginError("Could not connect to the admin API.");
    }
  };

  const logout = () => {
    sessionStorage.removeItem("onex-admin-token");
    setAdminToken("");
    setAuthenticated(false);
    setPassword("");
    setLoginError("");
  };

  if (!authenticated) {
    return (
      <main className="admin-login">
        <form className="admin-login-card" onSubmit={submitLogin}>
          <span className="admin-login-mark">NK</span>
          <p>ONEX CMS</p>
          <h1>Admin access</h1>
          <label htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            autoFocus
          />
          {loginError && <p className="admin-login-error" role="alert">{loginError}</p>}
          <button type="submit">Open admin panel</button>
          <a href="/latest-news">Return to Latest News</a>
        </form>
      </main>
    );
  }

  const savePosts = (nextPosts) => {
    setPosts(nextPosts);
  };

  const saveAll = async () => {
    await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json", "x-admin-token": adminToken },
      body: JSON.stringify(settings),
    }).catch(() => {});
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  };

  const saveHomepageContent = async (content = homepageContent, notice = "Homepage changes saved.") => {
    if (!content) return false;
    setHomepageSaving(true);
    setHomepageError("");
    setHomepageNotice("");
    try {
      const response = await fetch("/api/admin/homepage", {
        method: "PUT",
        headers: { "Content-Type": "application/json", "x-admin-token": adminToken },
        body: JSON.stringify(content),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not save homepage changes.");
      setHomepageContent(result);
      setHomepageNotice(notice);
      return true;
    } catch (error) {
      setHomepageError(error.message || "Could not connect to the homepage API.");
      return false;
    } finally {
      setHomepageSaving(false);
    }
  };

  const addLinkedInPost = async (event) => {
    event.preventDefault();
    setHomepageError("");
    let url;
    try {
      url = new URL(linkedinPostLink.trim());
    } catch {
      setHomepageError("Paste the full LinkedIn post URL.");
      return;
    }
    if (
      url.protocol !== "https:"
      || !(url.hostname === "linkedin.com" || url.hostname.endsWith(".linkedin.com"))
    ) {
      setHomepageError("Use a public linkedin.com post URL. Short lnkd.in links are not supported.");
      return;
    }
    let path;
    try {
      path = decodeURIComponent(url.pathname);
    } catch {
      setHomepageError("That LinkedIn URL is not valid.");
      return;
    }
    const activityId = path.match(/(?:activity-|urn:li:activity:)(\d{10,30})/i)?.[1];
    if (!activityId) {
      setHomepageError("That URL does not contain a LinkedIn post. Copy the link from an individual post.");
      return;
    }
    if (homepageContent.linkedinPosts.some((post) => post.activityId === activityId)) {
      setHomepageError("That LinkedIn post is already on the homepage.");
      return;
    }
    const date = new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date());
    const nextContent = {
      ...homepageContent,
      linkedinPosts: [
        { activityId, title: `LinkedIn post · ${date}` },
        ...homepageContent.linkedinPosts,
      ],
    };
    const added = await saveHomepageContent(nextContent, "LinkedIn post added and published.");
    if (added) setLinkedinPostLink("");
  };

  const removeLinkedInPost = async (activityId) => {
    const nextContent = {
      ...homepageContent,
      linkedinPosts: homepageContent.linkedinPosts.filter((post) => post.activityId !== activityId),
    };
    await saveHomepageContent(nextContent, "LinkedIn post removed from the homepage.");
  };

  const submitPost = async (event) => {
    event.preventDefault();
    const action = event.nativeEvent.submitter?.value;
    const status = action === "draft" ? "Draft" : action === "publish" ? "Published" : draft.status;
    const sections = getPostSections(draft);
    if (!draft.title.trim()) {
      setEditorError("Add a headline before saving this content.");
      return;
    }
    if (!sections.length) {
      setEditorError("Select at least one content section.");
      return;
    }
    if (sections.includes("Reward") && status === "Published" && !draft.image) {
      setEditorError("Add a reward image before saving this item.");
      return;
    }
    if (sections.includes("Gallery") && status === "Published" && !draft.image && !draft.galleryImages.length) {
      setEditorError("Add at least one image to this gallery before publishing.");
      return;
    }

    const normalizedDraft = {
      ...draft,
      content: contentEditorRef.current?.innerHTML ?? draft.content,
      section: sections[0],
      sections,
      galleryImages: sections.includes("Gallery") && !draft.galleryImages.length && draft.image
        ? [draft.image]
        : draft.galleryImages,
      status,
      slug: createSlug(draft.slug || draft.title),
    };

    try {
      if (editingId) {
        const response = await fetch(`/api/admin/posts/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json", "x-admin-token": adminToken },
          body: JSON.stringify(normalizedDraft),
        });
        if (!response.ok) {
          const result = await response.json();
          setEditorError(result.error || "Could not update this post.");
          return;
        }
        const updated = await response.json();
        savePosts(posts.map((post) => post.id === editingId ? updated : post));
      }
      else {
        const response = await fetch("/api/admin/posts", {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-admin-token": adminToken },
          body: JSON.stringify(normalizedDraft),
        });
        if (!response.ok) {
          const result = await response.json();
          setEditorError(result.error || "Could not create this post.");
          return;
        }
        const created = await response.json();
        savePosts([...posts, created]);
      }
      setEditorError("");
      setDraft({ ...EMPTY_POST });
      setEditingId(null);
    } catch {
      setEditorError("Could not connect to the content API.");
    }
  };

  const editPost = (post) => {
    setEditingId(post.id);
    setDraft({
      title: post.title,
      slug: post.slug || createSlug(post.title),
      category: post.category,
      section: post.section || "Blog",
      sections: getPostSections(post),
      date: post.date,
      excerpt: post.excerpt,
      recognitionText: post.recognitionText || "",
      galleryImages: Array.isArray(post.galleryImages) ? post.galleryImages : [],
      image: post.image,
      content: post.content || "",
      author: post.author || "ONEXNEWS Desk",
      tags: post.tags || "",
      featured: Boolean(post.featured),
      status: post.status || "Published",
    });
  };

  const deletePost = async (id) => {
    const response = await fetch(`/api/admin/posts/${id}`, {
      method: "DELETE",
      headers: { "x-admin-token": adminToken },
    });
    if (response.ok) savePosts(posts.filter((post) => post.id !== id));
  };

  const uploadImage = (event, field) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setDraft((current) => ({ ...current, [field]: String(reader.result) }));
    reader.readAsDataURL(file);
  };

  const uploadGalleryImages = (event) => {
    const input = event.currentTarget;
    const files = Array.from(input.files || []);
    input.value = "";
    if (!files.length) return;

    Promise.all(files.map((file) => new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") resolve(reader.result);
        else reject(new Error("Could not read gallery image."));
      };
      reader.onerror = () => reject(reader.error || new Error("Could not read gallery image."));
      reader.readAsDataURL(file);
    }))).then((images) => {
      setDraft((current) => ({
        ...current,
        galleryImages: [...current.galleryImages, ...images],
        image: current.image || images[0],
      }));
      setEditorError("");
    }).catch(() => {
      setEditorError("Could not read one or more gallery images. Try different image files.");
    });
  };

  const formatText = (command, value = null) => {
    document.execCommand(command, false, value);
  };

  const resetDemo = async () => {
    for (const post of posts) {
      await fetch(`/api/admin/posts/${post.id}`, {
        method: "DELETE",
        headers: { "x-admin-token": adminToken },
      });
    }
    for (const post of DEFAULT_ARTICLES) {
      await fetch("/api/admin/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-admin-token": adminToken },
        body: JSON.stringify({ ...post, date: post.date, status: "Published" }),
      });
    }
    await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json", "x-admin-token": adminToken },
      body: JSON.stringify(DEFAULT_SETTINGS),
    });
    setPosts(DEFAULT_ARTICLES);
    setSettings(DEFAULT_SETTINGS);
  };

  return (
    <main className="admin-page">
      <aside className="admin-sidebar">
        <a className="admin-brand" href="/">
          <span>NK</span>
          <strong>ONEX CMS</strong>
        </a>
        <nav aria-label="Admin sections">
          <button type="button" className={activeTab === "posts" ? "is-active" : ""} onClick={() => setActiveTab("posts")}>Latest News posts</button>
          <button type="button" className={activeTab === "homepage" ? "is-active" : ""} onClick={() => setActiveTab("homepage")}>Homepage</button>
          <button type="button" className={activeTab === "sections" ? "is-active" : ""} onClick={() => setActiveTab("sections")}>Page sections</button>
          <button type="button" className={activeTab === "appearance" ? "is-active" : ""} onClick={() => setActiveTab("appearance")}>Appearance</button>
        </nav>
        <a className="admin-view-site" href="/latest-news" target="_blank" rel="noreferrer">View Latest News</a>
      </aside>

      <section className="admin-content">
        <header className="admin-header">
          <div>
            <p>Website content</p>
            <h1>Content administration</h1>
          </div>
          <div className="admin-actions">
            <button type="button" className="admin-secondary" onClick={logout}>Log out</button>
            {/* <button type="button" className="admin-secondary" onClick={resetDemo}>Reset demo</button> */}
            <button
              type="button"
              className="admin-primary"
              onClick={activeTab === "homepage" ? () => saveHomepageContent() : saveAll}
              disabled={activeTab === "homepage" && (!homepageContent || homepageSaving)}
            >
              {activeTab === "homepage"
                ? homepageSaving ? "Saving..." : "Save changes"
                : saved ? "Saved" : "Save changes"}
            </button>
          </div>
        </header>

        {activeTab === "posts" && (
          <>
          <div className="admin-editor-layout">
            <form className="admin-editor-main" onSubmit={submitPost}>
              <div className="admin-editor-heading">
                <div>
                  <p>Editorial workspace</p>
                  <h2>{editingId ? "Edit content" : "Create content"}</h2>
                </div>
                <div className="admin-editor-actions">
                  <button type="submit" name="postAction" value="draft" className="admin-secondary" disabled={!draft.title.trim()}>Save draft</button>
                  <button type="submit" name="postAction" value="publish" className="admin-primary" disabled={!draft.title.trim() || (draft.section === "Reward" && !draft.image)}>Publish</button>
                </div>
              </div>
              {editorError && <p className="admin-form-error" role="alert">{editorError}</p>}

              <section className="admin-story-section">
                <h3>Story content</h3>
                <div className="admin-field admin-field-wide">
                  <label htmlFor="post-title">Article headline</label>
                  <input
                    id="post-title"
                    value={draft.title}
                    onChange={(event) => setDraft({ ...draft, title: event.target.value, slug: draft.slug || createSlug(event.target.value) })}
                    placeholder="Write a clear, compelling headline"
                  />
                </div>
                <div className="admin-field admin-field-wide">
                  <label htmlFor="post-slug">URL slug</label>
                  <input id="post-slug" value={draft.slug} onChange={(event) => setDraft({ ...draft, slug: createSlug(event.target.value) })} placeholder="your-article-url" />
                </div>
                <div className="admin-field admin-field-wide">
                  <label htmlFor="post-excerpt">Short summary</label>
                  <textarea id="post-excerpt" rows="3" value={draft.excerpt} onChange={(event) => setDraft({ ...draft, excerpt: event.target.value })} placeholder="A short introduction for article cards and search results." />
                  <small>{draft.excerpt.length}/200 characters</small>
                </div>
                <div className="admin-field admin-field-wide">
                  <label>Article content</label>
                  <div
                    className="admin-rich-toolbar"
                    aria-label="Article formatting toolbar"
                    onMouseDown={(event) => event.preventDefault()}
                  >
                    <button type="button" onClick={() => formatText("bold")} aria-label="Bold"><strong>B</strong></button>
                    <button type="button" onClick={() => formatText("italic")} aria-label="Italic"><em>I</em></button>
                    <button type="button" onClick={() => formatText("formatBlock", "h2")} aria-label="Heading">H2</button>
                    <button type="button" onClick={() => formatText("formatBlock", "blockquote")} aria-label="Quote">Quote</button>
                    <button type="button" onClick={() => formatText("insertUnorderedList")} aria-label="Bullet list">List</button>
                    <button type="button" onClick={() => formatText("insertOrderedList")} aria-label="Numbered list">1.</button>
                    <button type="button" onClick={() => formatText("createLink", window.prompt("Link URL"))} aria-label="Link">Link</button>
                  </div>
                  <div
                    key={editingId || "new"}
                    ref={contentEditorRef}
                    className="admin-rich-editor"
                    contentEditable
                    suppressContentEditableWarning
                    data-placeholder="Start writing your article..."
                    dangerouslySetInnerHTML={{ __html: draft.content }}
                  />
                </div>
              </section>
            </form>

            <aside className="admin-editor-sidebar">
              <section>
                <h3>Publishing</h3>
                <fieldset className="admin-section-picker">
                  <legend>Content sections</legend>
                  <label>
                    <input
                      type="checkbox"
                      checked={POST_SECTIONS.every((section) => draft.sections.includes(section))}
                      onChange={(event) => {
                        const sections = event.target.checked ? [...POST_SECTIONS] : [];
                        setDraft({ ...draft, sections, section: sections[0] || "" });
                        setEditorError("");
                      }}
                    />
                    <span>Select all</span>
                  </label>
                  {POST_SECTIONS.map((section) => (
                    <label key={section}>
                      <input
                        type="checkbox"
                        checked={draft.sections.includes(section)}
                        onChange={(event) => {
                          const sections = event.target.checked
                            ? [...draft.sections, section]
                            : draft.sections.filter((selected) => selected !== section);
                          setDraft({ ...draft, sections, section: sections[0] || "" });
                          setEditorError("");
                        }}
                      />
                      <span>{section}</span>
                    </label>
                  ))}
                </fieldset>
                {draft.sections.includes("Reward") && (
                  <>
                    <p className="admin-reward-help">Reward posts with an image appear in Recognition and Gallery.</p>
                    <label>
                      <span>Recognition text (shown below the image)</span>
                      <textarea
                        rows="3"
                        value={draft.recognitionText}
                        onChange={(event) => setDraft({ ...draft, recognitionText: event.target.value })}
                        placeholder="Write the text to display over this image"
                      />
                    </label>
                  </>
                )}
                <label><span>Category</span><input value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} /></label>
                <label><span>Publish date</span><input value={draft.date} onChange={(event) => setDraft({ ...draft, date: event.target.value })} placeholder="June 12, 2026" /></label>
                <label><span>Author</span><input value={draft.author} onChange={(event) => setDraft({ ...draft, author: event.target.value })} /></label>
                <label><span>Tags</span><input value={draft.tags} onChange={(event) => setDraft({ ...draft, tags: event.target.value })} placeholder="Leadership, Real Estate" /></label>
                <label className="admin-check"><input type="checkbox" checked={draft.featured} onChange={(event) => setDraft({ ...draft, featured: event.target.checked })} /> <span>Feature on homepage</span></label>
                <label className="admin-status"><span>Story status</span><select value={draft.status} onChange={(event) => setDraft({ ...draft, status: event.target.value })}><option>Draft</option><option>Published</option></select></label>
              </section>
              <section>
                <h3>Cover image</h3>
                <div className="admin-cover-preview">
                  {draft.image ? <img src={draft.image} alt="" /> : <span>Demo cover image</span>}
                </div>
                <input className="admin-file" type="file" accept="image/*" onChange={(event) => uploadImage(event, "image")} />
                <input value={draft.image} onChange={(event) => setDraft({ ...draft, image: event.target.value })} placeholder="Cover image URL" />
              </section>
              {draft.sections.includes("Gallery") && (
                <section>
                  <h3>Gallery album images</h3>
                  <p className="admin-reward-help">Upload multiple photos. Visitors can open this album to browse them.</p>
                  <input className="admin-file" type="file" accept="image/*" multiple onChange={uploadGalleryImages} />
                  {draft.galleryImages.length > 0 && (
                    <div className="admin-gallery-images">
                      {draft.galleryImages.map((image, index) => (
                        <div className="admin-gallery-image" key={`${index}-${image.length}`}>
                          <img src={image} alt={`Gallery photo ${index + 1}`} />
                          <button
                            type="button"
                            className="admin-gallery-image-remove"
                            aria-label={`Remove gallery photo ${index + 1}`}
                            onClick={() => setDraft((current) => ({
                              ...current,
                              galleryImages: current.galleryImages.filter((_, imageIndex) => imageIndex !== index),
                            }))}
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}
            </aside>
          </div>
          <div className="admin-post-list">
            <div className="admin-post-list-toolbar">
              <h2>All content</h2>
              <label>
                <span>Show</span>
                <select value={postListSection} onChange={(event) => setPostListSection(event.target.value)}>
                  <option value="All">All sections</option>
                  {POST_SECTIONS.map((section) => <option key={section}>{section}</option>)}
                </select>
              </label>
            </div>
            {posts.filter((post) => postListSection === "All" || getPostSections(post).includes(postListSection)).map((post) => (
              <article className="admin-post-row" key={post.id}>
                <img src={post.image} alt="" />
                <div>
                  <p>{getPostSections(post).join(", ")} · {post.category}</p>
                  <h3>{post.title}</h3>
                  <time>{post.date}</time>
                </div>
                <button type="button" onClick={() => editPost(post)}>Edit</button>
                <button type="button" className="admin-delete" onClick={() => deletePost(post.id)}>Delete</button>
              </article>
            ))}
            {posts.filter((post) => postListSection === "All" || getPostSections(post).includes(postListSection)).length === 0 && (
              <p className="admin-empty-posts">No content in this section yet.</p>
            )}
          </div>
          </>
        )}

        {activeTab === "homepage" && (
          <div className="admin-homepage-stack">
            {homepageError && <p className="admin-form-error" role="alert">{homepageError}</p>}
            {homepageNotice && <p className="admin-success-message" role="status">{homepageNotice}</p>}
            {!homepageContent && !homepageError && <p className="admin-panel admin-homepage-loading">Loading homepage settings...</p>}
            {homepageContent && (
              <>
                <div className="admin-panel">
                  <div className="admin-panel-heading">
                    <div>
                      <h2>Chairman portrait</h2>
                      <p>Change the photo shown beside the chairman's message on the homepage.</p>
                    </div>
                  </div>
                  <div className="admin-homepage-list">
                    <div className="admin-cover-preview admin-homepage-chairman-preview">
                      {homepageContent.chairman.image
                        ? <img src={homepageContent.chairman.image} alt="" />
                        : <span>Portrait preview</span>}
                    </div>
                    <div className="admin-settings-grid">
                      <label className="admin-field admin-field-wide">
                        <span>Portrait image URL or site path</span>
                        <input
                          value={homepageContent.chairman.image}
                          placeholder="https://... or /images/chairman.jpg"
                          onChange={(event) => setHomepageContent({
                            ...homepageContent,
                            chairman: { ...homepageContent.chairman, image: event.target.value },
                          })}
                        />
                        <small>Upload a local image to the site's public folder with cPanel File Manager, then enter its public path.</small>
                      </label>
                      <label className="admin-field admin-field-wide">
                        <span>Image description (accessibility)</span>
                        <input
                          value={homepageContent.chairman.alt}
                          onChange={(event) => setHomepageContent({
                            ...homepageContent,
                            chairman: { ...homepageContent.chairman, alt: event.target.value },
                          })}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div className="admin-panel">
                  <div className="admin-panel-heading">
                    <div>
                      <h2>Homepage banner</h2>
                      <p>Edit the existing hero slides without changing their design.</p>
                    </div>
                  </div>
                  <div className="admin-homepage-list">
                    {homepageContent.slides.map((slide, index) => (
                      <section className="admin-homepage-item" key={`slide-${index}`}>
                        <div className="admin-homepage-item-heading">
                          <strong>Banner {index + 1}</strong>
                          <button
                            type="button"
                            className="admin-delete"
                            onClick={() => setHomepageContent({
                              ...homepageContent,
                              slides: homepageContent.slides.filter((_, slideIndex) => slideIndex !== index),
                            })}
                            disabled={homepageContent.slides.length <= 1}
                          >
                            Remove
                          </button>
                        </div>
                        <div className="admin-settings-grid">
                          {[
                            ["eyebrow", "Banner label"],
                            ["title", "Title"],
                            ["titleAccent", "Highlighted title"],
                          ].map(([key, label]) => (
                            <label className="admin-field" key={key}>
                              <span>{label}</span>
                              <input
                                value={slide[key]}
                                onChange={(event) => setHomepageContent({
                                  ...homepageContent,
                                  slides: homepageContent.slides.map((item, slideIndex) => (
                                    slideIndex === index ? { ...item, [key]: event.target.value } : item
                                  )),
                                })}
                              />
                            </label>
                          ))}
                          <label className="admin-field admin-field-wide">
                            <span>Description</span>
                            <textarea
                              rows="3"
                              value={slide.description}
                              onChange={(event) => setHomepageContent({
                                ...homepageContent,
                                slides: homepageContent.slides.map((item, slideIndex) => (
                                  slideIndex === index ? { ...item, description: event.target.value } : item
                                )),
                              })}
                            />
                          </label>
                          <label className="admin-field admin-field-wide">
                            <span>Banner image URL or site path</span>
                            <input
                              value={slide.image}
                              placeholder="https://... or /images/banner.jpg"
                              onChange={(event) => setHomepageContent({
                                ...homepageContent,
                                slides: homepageContent.slides.map((item, slideIndex) => (
                                  slideIndex === index ? { ...item, image: event.target.value } : item
                                )),
                              })}
                            />
                            <small>For a local image, upload it to the site with cPanel File Manager and enter its public path.</small>
                          </label>
                          <label className="admin-field admin-field-wide">
                            <span>Image description (accessibility)</span>
                            <input
                              value={slide.alt}
                              onChange={(event) => setHomepageContent({
                                ...homepageContent,
                                slides: homepageContent.slides.map((item, slideIndex) => (
                                  slideIndex === index ? { ...item, alt: event.target.value } : item
                                )),
                              })}
                            />
                          </label>
                        </div>
                      </section>
                    ))}
                    <button
                      type="button"
                      className="admin-secondary"
                      onClick={() => setHomepageContent({
                        ...homepageContent,
                        slides: [...homepageContent.slides, {
                          eyebrow: "NEW BANNER",
                          title: "Banner title",
                          titleAccent: "Highlighted title.",
                          description: "Add a short description.",
                          image: "",
                          alt: "",
                        }],
                      })}
                      disabled={homepageContent.slides.length >= 8}
                    >
                      Add banner
                    </button>
                  </div>
                </div>

                <div className="admin-panel">
                  <div className="admin-panel-heading">
                    <div>
                      <h2>LinkedIn posts</h2>
                      <p>Paste a public LinkedIn post link. Add saves it and publishes the post on the homepage.</p>
                    </div>
                  </div>
                  <form className="admin-linkedin-add" onSubmit={addLinkedInPost}>
                    <label className="admin-field">
                      <span>LinkedIn post URL</span>
                      <input
                        type="url"
                        value={linkedinPostLink}
                        onChange={(event) => setLinkedinPostLink(event.target.value)}
                        placeholder="https://www.linkedin.com/posts/..."
                        required
                      />
                    </label>
                    <button
                      type="submit"
                      className="admin-primary"
                      disabled={!linkedinPostLink.trim() || homepageContent.linkedinPosts.length >= 30 || homepageSaving}
                    >
                      Add post
                    </button>
                  </form>
                  <p className="admin-homepage-help">Use an individual public post URL, not a profile link or shortened lnkd.in link.</p>
                  <div className="admin-homepage-list">
                    {homepageContent.linkedinPosts.map((post) => (
                      <div className="admin-linkedin-row" key={post.activityId}>
                        <div>
                          <strong>{post.title}</strong>
                          <a
                            href={`https://www.linkedin.com/embed/feed/update/urn:li:activity:${post.activityId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View embedded post
                          </a>
                        </div>
                        <button
                          type="button"
                          className="admin-delete"
                          onClick={() => removeLinkedInPost(post.activityId)}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                    {homepageContent.linkedinPosts.length === 0 && (
                      <p className="admin-empty-posts">No LinkedIn posts added yet.</p>
                    )}
                  </div>
                </div>

                <div className="admin-panel">
                  <div className="admin-panel-heading">
                    <div>
                      <h2>Awards &amp; recognition</h2>
                      <p>Update the text, images, and captions in the existing awards carousel.</p>
                    </div>
                  </div>
                  <div className="admin-settings-grid">
                    <label className="admin-field">
                      <span>Section label</span>
                      <input
                        value={homepageContent.awardsSection.eyebrow}
                        onChange={(event) => setHomepageContent({
                          ...homepageContent,
                          awardsSection: { ...homepageContent.awardsSection, eyebrow: event.target.value },
                        })}
                      />
                    </label>
                    <label className="admin-field admin-field-wide">
                      <span>Section heading</span>
                      <input
                        value={homepageContent.awardsSection.heading}
                        onChange={(event) => setHomepageContent({
                          ...homepageContent,
                          awardsSection: { ...homepageContent.awardsSection, heading: event.target.value },
                        })}
                      />
                    </label>
                    <label className="admin-field admin-field-wide">
                      <span>Section description</span>
                      <textarea
                        rows="3"
                        value={homepageContent.awardsSection.description}
                        onChange={(event) => setHomepageContent({
                          ...homepageContent,
                          awardsSection: { ...homepageContent.awardsSection, description: event.target.value },
                        })}
                      />
                    </label>
                  </div>
                  <div className="admin-homepage-list">
                    {homepageContent.awards.map((award, index) => (
                      <section className="admin-homepage-item" key={`award-${index}`}>
                        <div className="admin-homepage-item-heading">
                          <strong>Award {index + 1}</strong>
                          <button
                            type="button"
                            className="admin-delete"
                            onClick={() => setHomepageContent({
                              ...homepageContent,
                              awards: homepageContent.awards.filter((_, awardIndex) => awardIndex !== index),
                            })}
                          >
                            Remove
                          </button>
                        </div>
                        <div className="admin-settings-grid">
                          <label className="admin-field">
                            <span>Card caption</span>
                            <input
                              value={award.title}
                              onChange={(event) => setHomepageContent({
                                ...homepageContent,
                                awards: homepageContent.awards.map((item, awardIndex) => (
                                  awardIndex === index ? { ...item, title: event.target.value } : item
                                )),
                              })}
                            />
                          </label>
                          <label className="admin-field admin-field-wide">
                            <span>Award image URL or site path</span>
                            <input
                              value={award.image}
                              placeholder="https://... or /images/award.jpg"
                              onChange={(event) => setHomepageContent({
                                ...homepageContent,
                                awards: homepageContent.awards.map((item, awardIndex) => (
                                  awardIndex === index ? { ...item, image: event.target.value } : item
                                )),
                              })}
                            />
                            <small>For a local image, upload it to the site with cPanel File Manager and enter its public path.</small>
                          </label>
                        </div>
                      </section>
                    ))}
                    <button
                      type="button"
                      className="admin-secondary"
                      onClick={() => setHomepageContent({
                        ...homepageContent,
                        awards: [...homepageContent.awards, { title: `AWARD NAME 0${homepageContent.awards.length + 1}`, image: "" }],
                      })}
                      disabled={homepageContent.awards.length >= 30}
                    >
                      Add award
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {activeTab === "sections" && (
          <div className="admin-panel">
            <div className="admin-panel-heading"><h2>Page sections</h2></div>
            <div className="admin-settings-grid">
              <label className="admin-field">
                <span>Hero eyebrow</span>
                <input value={settings.eyebrow} onChange={(event) => setSettings({ ...settings, eyebrow: event.target.value })} />
              </label>
              <label className="admin-field">
                <span>Hero title</span>
                <input value={settings.title} onChange={(event) => setSettings({ ...settings, title: event.target.value })} />
              </label>
              <label className="admin-field admin-field-wide">
                <span>Hero subtitle</span>
                <textarea rows="3" value={settings.subtitle} onChange={(event) => setSettings({ ...settings, subtitle: event.target.value })} />
              </label>
              <label className="admin-field admin-field-wide">
                <span>Hero image URL</span>
                <input value={settings.heroImage} onChange={(event) => setSettings({ ...settings, heroImage: event.target.value })} />
              </label>
              <label className="admin-field admin-field-wide">
                <span>Feature title</span>
                <input value={settings.featureTitle} onChange={(event) => setSettings({ ...settings, featureTitle: event.target.value })} />
              </label>
              <label className="admin-field admin-field-wide">
                <span>Feature text</span>
                <textarea rows="3" value={settings.featureText} onChange={(event) => setSettings({ ...settings, featureText: event.target.value })} />
              </label>
            </div>
            <div className="admin-toggles">
              {[["showHero", "Hero section"], ["showFeature", "Feature section"], ["showArchive", "Latest News archive"]].map(([key, label]) => (
                <label key={key}>
                  <input type="checkbox" checked={settings[key]} onChange={(event) => setSettings({ ...settings, [key]: event.target.checked })} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {activeTab === "appearance" && (
          <div className="admin-panel">
            <div className="admin-panel-heading"><h2>Appearance</h2></div>
            <div className="admin-settings-grid">
              <label className="admin-field"><span>Page background</span><input type="color" value={settings.paper} onChange={(event) => setSettings({ ...settings, paper: event.target.value })} /></label>
              <label className="admin-field"><span>Text color</span><input type="color" value={settings.ink} onChange={(event) => setSettings({ ...settings, ink: event.target.value })} /></label>
              <label className="admin-field"><span>Gold accent</span><input type="color" value={settings.gold} onChange={(event) => setSettings({ ...settings, gold: event.target.value })} /></label>
              <label className="admin-field"><span>Article layout</span>
                <select value={settings.layout} onChange={(event) => setSettings({ ...settings, layout: event.target.value })}>
                  <option value="grid">Premium grid</option>
                  <option value="list">Editorial list</option>
                </select>
              </label>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
