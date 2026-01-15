import { useState } from "react";

const content = [
  {
    id: 1,
    title: "Quality Education",
    body: "Getting a good education that is relevant to your interests and career goals is the first step towards success. It helps build the foundation of knowledge and skills needed.",
  },
  {
    id: 2,
    title: "Hard Work and Consistency",
    body: "Hard work, dedication, and consistency are the keys to achieving your goals. Staying focused on your efforts, continuing to learn, and not giving up easily are important parts of the journey to success.",
  },
  {
    id: 3,
    title: "Networking and Collaboration",
    body: "Building relationships with others in your field, learning from them, and collaborating on relevant projects can open doors to new opportunities and expand your professional network.",
  },
];

export default function App() {
  return (
    <div>
      <Tabbed content={content} />
    </div>
  );
}

function Tabbed({ content }) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      <div className="tabs">
        <Tab num={0} activeTab={activeTab} onClick={setActiveTab} />
        <Tab num={1} activeTab={activeTab} onClick={setActiveTab} />
        <Tab num={2} activeTab={activeTab} onClick={setActiveTab} />
        <Tab num={3} activeTab={activeTab} onClick={setActiveTab} />
      </div>

      {activeTab <= 2 ? (
        <TabContent
          item={content.at(activeTab)}
          key={content.at(activeTab).id}
        />
      ) : (
        <AnotherTabContent />
      )}

      {/* {AnotherTabContent({ item: content.at(activeTab) })} */}
      {/* {TabContent({ item: content.at(activeTab) })} */}
    </div>
  );
}

function Tab({ num, activeTab, onClick }) {
  return (
    <button
      className={activeTab === num ? "tab active" : "tab"}
      onClick={() => onClick(num)}
    >
      Tab {num + 1}
    </button>
  );
}

function TabContent({ item }) {
  const [showDetails, setShowDetails] = useState(true);
  const [likes, setLikes] = useState(0);

  console.log("Render");

  function handleInc() {
    setLikes((likes) => likes + 1);
  }

  function handleLikes() {
    // setLikes(likes + 1);
    // setLikes(likes + 1); //2
    // setLikes(likes + 1); //3

    // setLikes((likes) => likes + 1);
    // setLikes((likes) => likes + 1);
    // setLikes((likes) => {
    //   const lastLikes = likes + 1;
    //   console.log(lastLikes);
    //   return lastLikes;
    // });

    // console.log(likes);

    handleInc();
    handleInc();
    handleInc();
  }

  function handleUndo() {
    setShowDetails(true);
    setLikes(0);
    console.log(showDetails, likes);
  }

  function handleUndoLater() {
    setTimeout(handleUndo, 2000);
  }

  return (
    <div className="tab-content">
      <h4>{item.title}</h4>
      {showDetails && <p>{item.body}</p>}

      <div className="tab-actions">
        <button onClick={() => setShowDetails((h) => !h)}>
          {showDetails ? "Hide" : "Show"} Details
        </button>

        <div className="hearts-counter">
          <span>{likes} 👍</span>
          <button onClick={handleInc}>+1</button>
          <button onClick={handleLikes}>+3</button>
        </div>
      </div>

      <div className="tab-undo">
        <button onClick={handleUndo}>Undo</button>
        <button onClick={handleUndoLater}>Undo in 2s</button>
      </div>
    </div>
  );
}

function AnotherTabContent() {
  return (
    <div className="tab-content">
      <h4>I am a different tab, so the state data will be lost 💣</h4>
      <p>
        When you return to a tab that has data, it will be lost and start from
        the beginning.
      </p>
    </div>
  );
}

// console.log(<AnotherTabContent item={123} />);
// console.log(AnotherTabContent());
