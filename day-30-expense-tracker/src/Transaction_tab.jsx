import Desc_dashboard from "./dashboard/Desc_dashboard";
import Small_cards_combo from "./dashboard/Small_cards/Small_cards_combo";

import { useState } from "react";

function Transaction_tab() {
  const [text, setText] = useState("");
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 px-4 py-2">
        <Desc_dashboard
          heading="Transaction"
          description="search,filter and manage all entries"
        ></Desc_dashboard>
        <Small_cards_combo></Small_cards_combo>

        {/* <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-3">
          <div className="border border-zinc-500 h-10 w-60">
            
            <input
              id="my-input"
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="search description"
              className="h-full w-full p-2"
            />
          </div>
          <div className="border border-zinc-500 h-10 w-60">all types</div>
          <div className="border border-zinc-500 h-10 w-60">all categories</div>
          <div className="border border-zinc-500 h-10 w-60">date</div>
        </div> */}
        <div className=" grid grid-cols-4 lg:col-span-4 gap-3">
            <div className="border border-zinc-500 h-10 w-100 ">div1</div>
            <div>div2</div>
            <div>div3</div>
            <div>div4</div>
        </div>
      </div>
    </>
  );
}

export default Transaction_tab;



