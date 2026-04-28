'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowUp, ArrowLeft, MessageSquare, Send } from 'lucide-react';

// Mock post data (in real app, this would come from params/database)
const mockPost = {
  id: '1',
  title: 'Best PGs near Symbiosis Pune with good WiFi',
  category: 'Housing Tips',
  author: 'Rahul S.',
  college: 'Symbiosis Pune',
  date: '2 days ago',
  fullContent: `Hey everyone!

I'm looking for recommendations for PGs within 2km of Symbiosis campus. Need reliable WiFi for online classes since most of my lectures are still online.

Here's what I'm looking for:
- Budget: 8k-12k per month
- Good WiFi (minimum 50 Mbps)
- Attached bathroom preferred
- Food included (vegetarian)
- 24/7 access

I've already checked out a few places:
1. Shivam PG - Good location but WiFi was terrible
2. Sai PG - Nice rooms but way over budget (15k)
3. Omkar PG - Decent WiFi but no food options

Would really appreciate any suggestions from seniors or current students who have experience with PGs in this area. Also, any tips on negotiating rent with landlords would be helpful!

Thanks in advance!`,
  upvotes: 24,
  categoryColor: 'bg-blue-100 text-blue-700'
};

// Mock comments data
const mockComments = [
  {
    id: '1',
    author: 'Priya M.',
    college: 'Savitribai Phule Pune',
    date: '1 day ago',
    content: 'I stayed at Sunrise PG last year. WiFi was great (100 Mbps) and they have good food. Rent was 10k with attached bathroom.',
    upvotes: 8
  },
  {
    id: '2',
    author: 'Amit K.',
    college: 'Symbiosis Pune',
    date: '18 hours ago',
    content: 'Check out Sagar Residency on FC Road. They have special student discounts and the WiFi is really reliable. I got mine for 9.5k.',
    upvotes: 12
  },
  {
    id: '3',
    author: 'Neha P.',
    college: 'Symbiosis Pune',
    date: '12 hours ago',
    content: 'For negotiating rent, always ask for student discounts and try to pay quarterly instead of monthly. Most landlords give 5-10% discount for quarterly payments.',
    upvotes: 6
  }
];

export default function PostDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [post] = useState(mockPost);
  const [comments, setComments] = useState(mockComments);
  const [newComment, setNewComment] = useState('');
  const [isUpvoted, setIsUpvoted] = useState(false);
  const [upvotedComments, setUpvotedComments] = useState<Set<string>>(new Set());

  const handleUpvote = () => {
    setIsUpvoted(!isUpvoted);
  };

  const handleCommentUpvote = (commentId: string) => {
    const newUpvotedComments = new Set(upvotedComments);
    if (upvotedComments.has(commentId)) {
      newUpvotedComments.delete(commentId);
    } else {
      newUpvotedComments.add(commentId);
    }
    setUpvotedComments(newUpvotedComments);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      const comment = {
        id: String(comments.length + 1),
        author: 'You',
        college: 'Your College',
        date: 'Just now',
        content: newComment,
        upvotes: 0
      };
      setComments([...comments, comment]);
      setNewComment('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Link 
            href="/community"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to community
          </Link>
          
          <div className="flex items-start gap-3 mb-4">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${post.categoryColor}`}>
              {post.category}
            </span>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{post.title}</h1>
          
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
            <span className="font-medium">{post.author}</span>
            <span>•</span>
            <span>{post.college}</span>
            <span>•</span>
            <span>{post.date}</span>
          </div>
        </div>
      </div>

      {/* Post Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="prose prose-gray max-w-none">
            {post.fullContent.split('\n').map((paragraph, index) => (
              <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                {paragraph || <br />}
              </p>
            ))}
          </div>
          
          <div className="flex items-center gap-4 mt-8 pt-6 border-t">
            <button
              onClick={handleUpvote}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                isUpvoted
                  ? 'bg-teal-100 text-teal-700'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <ArrowUp className="w-4 h-4" />
              <span>{isUpvoted ? post.upvotes + 1 : post.upvotes}</span>
            </button>
            
            <div className="flex items-center gap-2 text-gray-500">
              <MessageSquare className="w-4 h-4" />
              <span className="text-sm">{comments.length} comments</span>
            </div>
          </div>
        </div>

        {/* Comments Section */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Comments</h2>
          
          {/* Add Comment Form */}
          <form onSubmit={handleCommentSubmit} className="mb-8">
            <div className="flex gap-3">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
              >
                <Send className="w-4 h-4" />
                Post
              </button>
            </div>
          </form>
          
          {/* Comments List */}
          <div className="space-y-4">
            {comments.map((comment) => (
              <div key={comment.id} className="border-b border-gray-100 pb-4 last:border-b-0">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-sm font-medium text-gray-600">
                    {comment.author.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-medium text-gray-900">{comment.author}</span>
                      <span className="text-sm text-gray-500">{comment.college}</span>
                      <span className="text-sm text-gray-500">{comment.date}</span>
                    </div>
                    <p className="text-gray-700 mb-3">{comment.content}</p>
                    <button
                      onClick={() => handleCommentUpvote(comment.id)}
                      className={`flex items-center gap-1 text-sm transition-colors ${
                        upvotedComments.has(comment.id)
                          ? 'text-teal-600'
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <ArrowUp className="w-3 h-3" />
                      <span>{upvotedComments.has(comment.id) ? comment.upvotes + 1 : comment.upvotes}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
