import getPostMetaData from "../components/getPostMetaData";
import PostPreview from "../components/PostPreview";

export default function Home() {
  const postPreviews = getPostMetaData().map((post) => (
    <PostPreview key={post.slug} {...post} />
  ));

  return (
    <div className="posts-div">
      <div className="blog-post">
        <h1 className="blog-title first">Ninad Naik&apos;s essays and notes</h1>
        <p className="blog-info thought-info">
          This is Ninad Naik&apos;s personal blog of essays and notes on
          learning, books, and technology. The posts share what he was reading
          and thinking about, from focus and social media to Linux,
          cryptocurrency, and everyday tools. Technical writing lives separately
          at tech.ninadnaik.me.
        </p>
        {postPreviews}
      </div>
    </div>
  );
}
