//UDMv3.8.1
//* DO NOT EDIT THIS BIT *
if (!exclude) { //********
//************************



///////////////////////////////////////////////////////////////////////////
//
//  ULTIMATE DROPDOWN MENU VERSION 3.8.1 by Brothercake
//  http://www.brothercake.com/dropdown/ 
//
//  Link-wrapping routine by Brendan Armstrong
//  Original KDE modifications by David Joham
//  Opera reload/resize based on a routine by Michael Wallner
//  Select-element hiding routine by Huy Do
//
///////////////////////////////////////////////////////////////////////////





// *** POSITIONING AND STYLES *********************************************



var menuALIGN = "left";		// alignment
var absLEFT = 	 300;		// absolute left or right position (if not center)
var absTOP = 	 213; 		// absolute top position

var staticMENU = false;		// static positioning mode (ie5/6 and ns4 only)

var stretchMENU = false;	// show empty cells
var showBORDERS = false;	// show empty cell borders

var baseHREF = "dscript89/";	// base path
var zORDER = 	1000;		// base z-order of nav structure (not ns4)

var mCOLOR = 	"#330033";	// main nav cell color
var rCOLOR = 	"#330033";	// main nav cell rollover color
var bSIZE = 	2;		// main nav border size
var bCOLOR = 	"#330033"	// main nav border color
var aLINK = 	"#00FFFF";	// main nav link color
var aHOVER = 	"";		// main nav link hover-color (dual purpose)
var aDEC = 	"none";		// main nav link decoration
var fFONT = 	"arial,sans serif";	// main nav font face		
var fSIZE = 	 11;		// main nav font size (pixels)	
var fWEIGHT = 	"0"		// main nav font weight
var tINDENT = 	7;		// main nav text indent (if text is left or right aligned)
var vPADDING = 	2;		// main nav vertical cell padding
var vtOFFSET = 	0;		// main nav vertical text offset ( pixels from middle)

var keepLIT =	true;		// keep rollover color when browsing menu
var vOFFSET = 	-1;		// shift the submenus vertically
var hOFFSET = 	-1;		// shift the submenus horizontally

var smCOLOR = 	"#330033";	// submenu cell color
var srCOLOR = 	"#330033";	// submenu cell rollover color
var sbSIZE = 	2;		// submenu border size
var sbCOLOR = 	"#1A0033"	// submenu border color
var saLINK = 	"#00FFFF";	// submenu link color
var saHOVER = 	"";		// submenu link hover-color (dual purpose)
var saDEC = 	"none";		// submenu link decoration
var sfFONT = 	"verdana,arial,sans serif";  // submenu font face		
var sfSIZE = 	9;		// submenu font size (pixels)	
var sfWEIGHT = 	"0"  	// submenu font weight
var stINDENT = 	5;		// submenu text indent (if text is left or right aligned)
var svPADDING = 2;		// submenu vertical cell padding
var svtOFFSET = 0;		// submenu vertical text offset ( pixels from middle)

var shSIZE =	3;		// menu drop shadow size 
var shCOLOR =	"1A0033";	// menu drop shadow color
var shOPACITY = 75;		// menu drop shadow opacity (not ie4/ns4/op5)

var keepSubLIT = true;		// keep submenu rollover color when browsing child menu	
var chvOFFSET = 5;		// shift the child menus vertically 			
var chhOFFSET = -3;		// shift the child menus horizontally 		

var closeTIMER = 330;		// menu closing delay time

var cellCLICK = true;		// links activate on TD click
var aCURSOR = "hand";		// cursor for active links (not ns4 or op5)

var altDISPLAY = "title";	// where to display alt text
var allowRESIZE = true;		// allow resize/reload

var redGRID = false;		// show a red grid
var gridWIDTH = 0;		// override grid width
var gridHEIGHT = 0;		// override grid height
var documentWIDTH = 0;		// override document width 


//** LINKS ***********************************************************

addMainItem("http://www.pakistanimaritime.com/","Home",50,"center","","An introduction to The PakistaniMaritime",0,0,"");

addMainItem("","About",60,"center","","",0,0,""); 

	defineSubmenuProperties(100,"left","left",0,0);

        addSubmenuItem("http://www.pakistanimaritime.com/sitemap.htm","Sitemap","","");

        addSubmenuItem("http://www.pakistanimaritime.com/guestbook/guestbook.htm","Guest Book:) >>","","");
		defineChildmenuProperties(50,"left","left",-1,-5);

		addChildmenuItem("http://www.pakistanimaritime.com/guestbook/guestbook.htm","View","","");
                addChildmenuItem("http://www.pakistanimaritime.com/guestbook/guestbook.htm","Page 1","","");
                addChildmenuItem("http://www.pakistanimaritime.com/guestbook/guestbook.htm","Page 2","","");
                addChildmenuItem("http://www.pakistanimaritime.com/guestbook/guestbook.htm","Page 3","","");
                addChildmenuItem("http://www.pakistanimaritime.com/guestbook/comments.htm","Sign","","");
	
        addSubmenuItem("mailto:webmaster@pakmaritime.com","E-Mail","","");
	
        addSubmenuItem("http://web.icq.com/whitepages/about_me/1,,,00.html?Uin=82862116","About Me","","");
	
        addSubmenuItem("http://www.qaisars.tk","My Resume:) >>","","");
		defineChildmenuProperties(140,"left","left",-1,-5);

		addChildmenuItem("http://qaisar.netfirms.com/","Resume Home","","");
                addChildmenuItem("http://qaisar.netfirms.com/download_%20my_%20resume.htm","Download Resume","","");
                addChildmenuItem("http://qaisar.netfirms.com/c.coc.htm","CoC","","");
                addChildmenuItem("http://qaisar.netfirms.com/stcw_95_courses.htm","STCW 95 Courses","","");
                addChildmenuItem("http://qaisar.netfirms.com/tanker_qualifications.htm","Tanker Qualifications","","");
                addChildmenuItem("http://qaisar.netfirms.com/BTEC.htm","BTEC/HND(Ntcl.St.)","","");
		addChildmenuItem("http://qaisar.netfirms.com/computer_skills.htm","Computers","","");
		addChildmenuItem("http://qaisar.netfirms.com/seaservice_experience.htm","Sea Service Exp.","","");
                addChildmenuItem("http://qaisar.netfirms.com/tanker_experience.htm","Tanker Experience","","");
                addChildmenuItem("http://qaisar.netfirms.com/Identity_Documentation.htm","Identity Documentation","","");
                addChildmenuItem("http://qaisar.netfirms.com/personal_perticulars_and_Contact.htm","Personal Particulars","","");

addMainItem("","Services",50,"center","","All services are free of charge and open to everybody",0,0,""); 

	defineSubmenuProperties(140,"left","left",0,0);

        addSubmenuItem("http://www.pakistanimaritime.com/hosting/index.htm","Free Web Site Hosting<BR> &<BR> Development","","We offer free one page web presence and its hosting on our server for your maritime related business absolutely free of charge.");

        addSubmenuItem("http://www.pakistanimaritime.com/ship-sea-essays/maritime-shipping-essays-articles.htm","Maritime Shipping Related<BR>Essays & Articals","","Writings of maritime interest.This section is dedicated to articles related to all dimensions of  shipping and life at sea. We invite you to bring your works in the open; write what you feel,bring forth your opinion and let others give their point of view.");

	
	addSubmenuItem("http://www.pakistanimaritime.com/ring.htm","PM SiteRing >>","","");

		defineChildmenuProperties(90,"left","left",-1,-5);

		addChildmenuItem("http://pub46.bravenet.com/sitering/show.php?usernum=3924944918","Site List","","");
		addChildmenuItem("http://pub46.bravenet.com/freelink/add.php?usernum=3924944918","Join","_blank","");
		
	addSubmenuItem("http://www.pakistanimaritime.com/group.htm","PM eGroups >>","","");
		defineChildmenuProperties(150,"left","left",-1,-5);

		addChildmenuItem("http://www.pakistanimaritime.com/group.htm","Info page","","");
		addChildmenuItem("http://groups.yahoo.com/group/PakistaniMaritime/","PakistaniMaritime e-Group","_blank","");
                addChildmenuItem("http://groups.yahoo.com/group/PakistaniMariner/","PakistaniMariner e-Group","_blank","");
		
	addSubmenuItem("http://pakistanimaritime.netfirms.com/ads/toc.htm","Maritime Classifieds >>","","");
		defineChildmenuProperties(110,"left","left",-1,-5);

		addChildmenuItem("http://www.pakistanimaritime.com/ads/toc.htm","Classifieds Page","","");
                addChildmenuItem("http://www.pakistanimaritime.com/ads/content1.htm","Classifieds Page 1","","");
                addChildmenuItem("http://www.pakistanimaritime.com/ads/content2.htm","Classifieds Page 2","","");
                addChildmenuItem("http://www.pakistanimaritime.com/ads/content3.htm","Classifieds Page 3","","");
                addChildmenuItem("http://www.pakistanimaritime.com/ads/content4.htm","Classifieds Page 4","","");
                addChildmenuItem("http://www.pakistanimaritime.com/ads/content5.htm","Classifieds Page 5","","");
		addChildmenuItem("http://www.pakistanimaritime.com/ads/post.htm","Post","","");
		addChildmenuItem("http://www.pakistanimaritime.com/ads/search.htm","Search","","");
		
	addSubmenuItem("http://www.pakistanimaritime.com/maritimetalk/disc_toc.htm","Discussion Forum >>","","");

		defineChildmenuProperties(80,"left","left",-1,-5);

		addChildmenuItem("http://www.pakistanimaritime.com/maritimetalk/disc_toc.htm","Forum","","");
		addChildmenuItem("http://www.pakistanimaritime.com/maritimetalk/disc_post.htm","Post","","");
		addChildmenuItem("http://www.pakistanimaritime.com/maritimetalk/disc_search.htm","Search","","");
		
        addSubmenuItem("http://pub46.bravenet.com/freelink/show.php?usernum=3924944918","Maritime Links >>","","");

		defineChildmenuProperties(80,"left","left",-1,-5);

		addChildmenuItem("http://pub46.bravenet.com/freelink/show.php?usernum=3924944918","View Links","","");
		addChildmenuItem("http://pub46.bravenet.com/freelink/add.php?usernum=3924944918","Post Links","","");
        
        addSubmenuItem("http://www.pakistanimaritime.com/mailing_list.htm","Mailing List","","");

        addSubmenuItem("http://www.pakistanimaritime.com/tell_friend.htm","Tell a Friend","","");
        addSubmenuItem("http://www.pakistanimaritime.com/mailing_list.htm#Previous%20Newsletters","Newsletters","","");


addMainItem(" http://www.pakistanimaritime.com/mariners/index.htm","Mariners Database",125,"center","","Provides an up to date contact list of Pakistani merchant navy employees including their particulars to all concerned, i.e., recruiting agents, shipping companies and who ever deems it necessary.",0,0,""); 

	defineSubmenuProperties(140,"left","left",0,0);

        addSubmenuItem(" http://www.pakistanimaritime.com/mariners/index.htm","Information","","");
	
	addSubmenuItem("http://www.pakistanimaritime.com/mariners/deck.htm","Deck Department >>","","");

		defineChildmenuProperties(80,"left","left",-1,-5);

		addChildmenuItem("http://www.pakistanimaritime.com/mariners/deck.htm","View List","","");
		addChildmenuItem("http://www.pakistanimaritime.com/mariners/post_deck.htm","Post","","");
		
	addSubmenuItem("http://www.pakistanimaritime.com/mariners/engine.htm","Engine Department >>","","");
		defineChildmenuProperties(80,"left","left",-1,-5);

		addChildmenuItem("http://www.pakistanimaritime.com/mariners/engine.htm","View List","","");
		addChildmenuItem("http://www.pakistanimaritime.com/mariners/post_engine.htm","Post","","");
		
	addSubmenuItem("http://www.pakistanimaritime.com/mariners/catering.htm","Catering Department >>","","");
		defineChildmenuProperties(80,"left","left",-1,-5);

		addChildmenuItem("http://www.pakistanimaritime.com/mariners/catering.htm","View List","","");
		addChildmenuItem("http://www.pakistanimaritime.com/mariners/post_catering.htm","Post","","");
				
	addSubmenuItem("http://www.pakistanimaritime.com/mariners/others.htm","Other Departments >>","","");

		defineChildmenuProperties(80,"left","left",-1,-5);

		addChildmenuItem("http://www.pakistanimaritime.com/mariners/others.htm","View List","","");
		addChildmenuItem("http://www.pakistanimaritime.com/mariners/post_others.htm","Post","","");
				
addMainItem("http://www.pakistanimaritime.com/photogallery/index.htm","Photo Gallery",75,"center","","Displays selection of photographs of maritime interest.","","");

        defineSubmenuProperties(75,"left","left",0,0);

        addSubmenuItem("http://www.pakistanimaritime.com/photogallery/index.htm","Corridor 1","","Disasters: Erica & Prestige.");

        addSubmenuItem("http://www.pakistanimaritime.com/photogallery/corridor2.htm","Corridor 2","","Miscellaneous Vessels and Related Selection.");

        addSubmenuItem("http://www.pakistanimaritime.com/photogallery/corridor3.htm","Corridor 3","","Miscellaneous Vessels and Related Selection.");

        addSubmenuItem("http://www.pakistanimaritime.com/photogallery/corridor4.htm","Corridor 4","","Drydocking and Related Selection.");
	
        addSubmenuItem("http://www.pakistanimaritime.com/photogallery/corridor5.htm","Corridor 5","","Panama Canal Transit.");

        addSubmenuItem("http://www.pakistanimaritime.com/photogallery/corridor6.htm","Corridor 6","","M.T. Aquidneck transiting river Laplata.");

        addSubmenuItem("http://www.pakistanimaritime.com/photogallery/corridor7.htm","Corridor 7","","Rough Seas,TRS & Hurricans,that we often come across!");		
        
addMainItem("","Awards & Memberships",150,"center","","Awards won and webring memberships enjoyed by this site. The page may load slowly due to graphics, HTML and size.",0,0,""); 

	defineSubmenuProperties(120,"right","right",0,0);
        
        addSubmenuItem("http://www.pakistanimaritime.com/webawards/winaward.htm","<< Award Programme","","");
		defineChildmenuProperties(100,"right","left",-1,5);

		addChildmenuItem("http://www.pakistanimaritime.com/webawards/awardwinners.htm","Award Winners","","");    
                addChildmenuItem("http://www.pakistanimaritime.com/webawards/submit_site.htm","Nominate Site","","");
                addChildmenuItem("http://www.pakistanimaritime.com/webawards/formrslt.htm","Pending Sites","","");
                addChildmenuItem("http://www.pakistanimaritime.com/webawards/purpose.htm","Purpose","","");
                addChildmenuItem("http://www.pakistanimaritime.com/webawards/guidelines.htm","Guidelines","","");
                addChildmenuItem("http://www.pakistanimaritime.com/webawards/criteria.htm","Award Criteria","","");
                addChildmenuItem("http://www.pakistanimaritime.com/webawards/disqualifications.htm","Disqualifications","","");
                addChildmenuItem("http://www.pakistanimaritime.com/webawards/ethics.htm","Ethics","","");
                addChildmenuItem("http://www.pakistanimaritime.com/webawards/copyright.htm","Copyright","","");
                addChildmenuItem("http://www.pakistanimaritime.com/webawards/scoring.htm","Scoring","","");
                addChildmenuItem("http://www.pakistanimaritime.com/webawards/statistics.htm","Statistics","","");
                addChildmenuItem("http://www.pakistanimaritime.com/webawards/faq.htm","FAQ","","");
                addChildmenuItem("http://www.pakistanimaritime.com/webawards/terms.htm","Terms","","");
                addChildmenuItem("http://www.pakistanimaritime.com/memberships.htm","Memberships","","");
              
              
       addSubmenuItem("http://www.pakistanimaritime.com/awards.htm","<< Awards Recieved","","");
                defineChildmenuProperties(100,"right","left",-1,-5);

		addChildmenuItem("http://www.pakistanimaritime.com/awards.htm","Awards Page 1","","");
		addChildmenuItem("http://www.pakistanimaritime.com/awards2.htm","Awards Page 2","","");
                addChildmenuItem("http://www.pakistanimaritime.com/awards3.htm","Awards Page 3","","");

	addSubmenuItem("http://www.pakistanimaritime.com/web_rings.htm","Web Rings","","");

        addSubmenuItem("http://www.pakistanimaritime.com/memberships.htm","Memberships","","");
                
        addSubmenuItem("http://www.pakistanimaritime.com/banner.htm","Banner Exchange","","");


			










//* DO NOT EDIT THIS BIT *
}//***********************
//************************

