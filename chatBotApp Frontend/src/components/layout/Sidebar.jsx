import ConversationList from "../sidebar/ConversationList";
import NewChatButton from "../sidebar/NewChatButton";
import SearchConversation from "../sidebar/SearchConversation";
import SidebarFooter from "../sidebar/SidebarFooter";
import SidebarHeader from "../sidebar/SidebarHeader";

function Sidebar() {
    return (

        <aside
            className="
            hidden
            md:flex
            md:w-80
            flex-col
            border-r
            bg-white
            "
        >

            <SidebarHeader />

            <NewChatButton />

            <SearchConversation />

            <ConversationList />

            <SidebarFooter />

        </aside>

    );
}

export default Sidebar;