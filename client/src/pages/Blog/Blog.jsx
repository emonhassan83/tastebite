import React from "react";
import "./Blog.css";
import { usePDF } from "react-to-pdf";

const Blog = () => {
  const { toPDF, targetRef } = usePDF({ filename: "tastebite-faqs.pdf" });

  return (
    <div className="mx-4 sm:mx-20 lg:mx-40 my-10 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-4xl font-extrabold text-slate-100 tracking-tight text-center sm:text-start">
          📚 Learning Corner & Blog
        </h1>
        <button
          className="btn btn-outline btn-amber btn-sm text-amber-400 border-amber-500/50 hover:bg-amber-500 hover:border-amber-500 hover:text-slate-950 transition-all duration-300"
          onClick={() => toPDF()}
        >
          📥 Download as PDF
        </button>
      </div>
      <div ref={targetRef} className="bg-slate-900/30 border border-slate-800/80 backdrop-blur-md rounded-2xl p-6 sm:p-12 shadow-2xl">
        <div className="blog__section text-slate-100">
          <h2 className="text-2xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-500 mb-10">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-8">
            <div className="p-6 bg-slate-900/40 border border-slate-800/60 rounded-xl shadow-lg hover:border-amber-500/30 transition-colors duration-300">
              <h3 className="text-xl font-bold text-amber-400 flex items-start gap-2">
                <span className="text-amber-500 font-extrabold">Q1.</span> 
                What is the difference between uncontrolled and controlled components in React?
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mt-3 pl-8">
                In a <strong>controlled component</strong>, the form data is handled by a React component state. The component serves as the &quot;single source of truth&quot; for the input values, making validation, dynamic styling, and complex flow control incredibly easy to implement.<br/><br/>
                Conversely, in an <strong>uncontrolled component</strong>, the form data is handled by the DOM itself. Instead of writing an event handler for every state update, you retrieve their current values directly from the DOM using React <code>Refs</code>. This is often simpler for basic, low-complexity forms but offers less real-time control.
              </p>
            </div>

            <div className="p-6 bg-slate-900/40 border border-slate-800/60 rounded-xl shadow-lg hover:border-amber-500/30 transition-colors duration-300">
              <h3 className="text-xl font-bold text-amber-400 flex items-start gap-2">
                <span className="text-amber-500 font-extrabold">Q2.</span> 
                How do you validate React props using PropTypes?
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mt-3 pl-8">
                React PropTypes is a built-in runtime type-checking feature that ensures components receive the correct data shapes from parent layouts. To use it:<br/><br/>
                1. Import <code>PropTypes</code> from the <code>&apos;prop-types&apos;</code> package.<br/>
                2. Map the <code>Component.propTypes</code> object to define validation constraints, for example: <code>Component.propTypes = &#123; name: PropTypes.string.isRequired, count: PropTypes.number &#125;</code>.<br/>
                3. If invalid types are supplied during development, a console warning will fire instantly, letting you catch prop integration bugs early.
              </p>
            </div>

            <div className="p-6 bg-slate-900/40 border border-slate-800/60 rounded-xl shadow-lg hover:border-amber-500/30 transition-colors duration-300">
              <h3 className="text-xl font-bold text-amber-400 flex items-start gap-2">
                <span className="text-amber-500 font-extrabold">Q3.</span> 
                What is the difference between Node.js and Express.js?
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mt-3 pl-8">
                <strong>Node.js</strong> is a runtime platform that enables compiling and running JavaScript directly on server environments, outside of web browsers. It exposes core low-level runtime systems like filesystem operations, file input/output buffers, and network interfaces.<br/><br/>
                <strong>Express.js</strong> is a lightweight web application framework designed to sit on top of Node.js. It simplifies building REST APIs by wrapping Node&apos;s raw HTTP servers with robust utilities for route handling, middleware integration, cookie management, and template engines.
              </p>
            </div>

            <div className="p-6 bg-slate-900/40 border border-slate-800/60 rounded-xl shadow-lg hover:border-amber-500/30 transition-colors duration-300">
              <h3 className="text-xl font-bold text-amber-400 flex items-start gap-2">
                <span className="text-amber-500 font-extrabold">Q4.</span> 
                What is a custom hook, and why would you create one?
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mt-3 pl-8">
                A <strong>custom hook</strong> is a standard JavaScript function whose name starts with the prefix <code>&quot;use&quot;</code> and which can call other React hooks (like <code>useState</code> or <code>useEffect</code>).<br/><br/>
                You create custom hooks to abstract stateful logic out of presentation files. For example, if multiple pages share identical routines for data-fetching, session checking, or viewport tracking, you can consolidate that logic in a custom hook. This reduces code duplication, promotes solid separation of concerns, and simplifies visual component testing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
