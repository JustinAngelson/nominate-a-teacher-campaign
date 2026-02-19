import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Heart, Share2, Calendar, CheckCircle2, Sprout, ArrowRight, Mail, Phone, Link2, Check, Trophy, Users } from "lucide-react";
import { SiFacebook, SiX, SiLinkedin, SiPinterest, SiNextdoor } from "react-icons/si";
import { useNominations, useVoteForNomination } from "@/hooks/use-nominations";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import type { Nomination } from "@shared/schema";
import logoUrl from "@assets/Tidy_Transformations_Logo_1_1768420242909.png";
import heroImage from "@assets/1611_(1)_1769141845152.jpg";
import bundleDetailsImage from "@assets/Screenshot_30-01-2026_at_10.31_(2)_1769787335178.png";

export default function Home() {
  const { toast } = useToast();
  const { data: nominees = [], isLoading } = useNominations();
  const voteMutation = useVoteForNomination();
  const [votedIds, setVotedIds] = useState<Set<number>>(new Set());
  const [copied, setCopied] = useState(false);

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = "Vote for a local teacher to win a $1,335 Tower Garden! Help bring sustainable gardening to classrooms in our community.";

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast({
        title: "Link copied!",
        description: "Share the campaign with friends and family.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please copy the URL from your browser.",
        variant: "destructive",
      });
    }
  };

  const handleVote = async (id: number) => {
    if (votedIds.has(id)) {
      toast({
        title: "Already voted!",
        description: "You've already cast your vote for this teacher.",
      });
      return;
    }
    try {
      await voteMutation.mutateAsync(id);
      setVotedIds(prev => new Set(prev).add(id));
      toast({
        title: "Vote counted!",
        description: "Share the link to rally more votes for your favorite teacher!",
      });
    } catch {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  };

  const getShareLink = (nominee: Nomination) => {
    const text = `I just voted for ${nominee.teacherName} from ${nominee.schoolName} to win a Tower Garden! Cast your vote too:`;
    return {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(text)}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(text)}`,
    };
  };

  const totalVotes = nominees.reduce((sum, n) => sum + n.votes, 0);

  const scrollToVote = () => {
    document.getElementById("vote-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation / Header */}
      <nav className="fixed w-full bg-white z-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <a href="https://www.tidytransformationsva.com" target="_blank" rel="noopener noreferrer">
              <img 
                src={logoUrl} 
                alt="Tidy Transformations" 
                className="h-[70px] w-auto"
                data-testid="img-logo"
              />
            </a>
            <Button onClick={scrollToVote} className="hidden sm:inline-flex rounded-full px-6" data-testid="button-vote-header">
              Vote Now <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="flex items-center">
                <div className="brand-accent-bar" />
                <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                  Nominate a Teacher Campaign
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1e3a5f] leading-[1.1]">
                Plant the Seeds of Learning: Nominate a Teacher
              </h1>
              
              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                Know a teacher who deserves something amazing? We're gifting a Tower Garden bundle to one local educator, and the community gets to decide! Nominate a teacher who goes above and beyond, then vote to help bring fresh food and hands-on learning into their classroom.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button 
                  size="lg" 
                  onClick={scrollToVote} 
                  className="rounded-full px-8"
                  data-testid="button-vote-hero"
                >
                  Vote Now <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">Share:</span>
                  <a 
                    href={shareLinks.facebook} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover-elevate"
                    data-testid="button-share-facebook"
                  >
                    <SiFacebook className="w-4 h-4" />
                  </a>
                  <a 
                    href={shareLinks.twitter} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover-elevate"
                    data-testid="button-share-twitter"
                  >
                    <SiX className="w-4 h-4" />
                  </a>
                  <a 
                    href={shareLinks.linkedin} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover-elevate"
                    data-testid="button-share-linkedin"
                  >
                    <SiLinkedin className="w-4 h-4" />
                  </a>
                  <button 
                    onClick={copyToClipboard}
                    className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover-elevate"
                    data-testid="button-copy-link"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-xl bg-white">
                <img 
                  src={heroImage} 
                  alt="Tower Garden hydroponic growing system" 
                  className="w-full h-auto"
                  data-testid="img-hero"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-[#fafafa]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <div className="flex items-center">
                <div className="brand-accent-bar" />
                <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                  About the Campaign
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f]">Why We're Doing This</h2>
              <p className="text-gray-600 leading-relaxed">
                At Tidy Transformations, our work goes far beyond organizing homes. Our clients trust us with items they no longer need, and we see that trust as a responsibility. Instead of letting those items sit unused, our goal is to thoughtfully return them to the community in meaningful ways.
              </p>
              <p className="text-gray-600 leading-relaxed">
                This Tower Garden giveaway is one way we're doing that — by supporting local teachers, encouraging healthy habits, and helping classrooms grow. When we help one space thrive, we believe the entire community benefits.
              </p>
            </div>
            <div>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div>
                    <h3 className="text-xl font-bold text-[#1e3a5f] mb-1">The Prize Bundle</h3>
                    <p className="text-gray-500 mb-4">Value: <span className="text-[#1e3a5f] font-bold">$1,335</span></p>
                    <ul className="space-y-2 mb-4">
                      {[
                        "Complete Tower Garden HOME Unit",
                        "Extension Kit for more plants",
                        "Indoor Grow Lights",
                        "Support Cage",
                        "Seedling Starter Kit & Nutrients"
                      ].map((item, i) => (
                        <li key={i} className="flex items-center text-gray-700 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <img 
                      src={bundleDetailsImage} 
                      alt="Complete Tower Garden bundle with all included accessories" 
                      className="w-full rounded-lg"
                      data-testid="img-bundle-details"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <div className="brand-accent-bar" />
              <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                Simple Process
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f]">How It Works</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Heart className="w-6 h-6" />, title: "Nominate", desc: "Submit the name of a teacher who inspires you.", date: "Jan 30 - Feb 12" },
              { icon: <Share2 className="w-6 h-6" />, title: "Share & Vote", desc: "Spread the word and vote for your favorite teacher.", date: "Jan 31 - Feb 13" },
              { icon: <Award className="w-6 h-6" />, title: "Winner Announced", desc: "The teacher with the most votes wins!", date: "Feb 17" },
              { icon: <Calendar className="w-6 h-6" />, title: "Delivery", desc: "We deliver and set up the garden.", date: "Feb 20 - Feb 28" }
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="bg-[#fafafa] p-6 rounded-xl text-center h-full">
                  <div className="w-12 h-12 mx-auto bg-white rounded-lg shadow-sm flex items-center justify-center text-primary mb-4 border border-gray-100">
                    {step.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-[#1e3a5f]">{step.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{step.desc}</p>
                  <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full">
                    {step.date}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vote Section */}
      <section id="vote-section" className="py-20 bg-[#1e3a5f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Vote for Your Favorite Teacher</h2>
            <p className="text-blue-200 mb-6">Every vote counts! Pick the teacher you think deserves a Tower Garden and share to rally support.</p>
            {totalVotes > 0 && (
              <div className="flex items-center justify-center gap-6 mb-2">
                <div className="flex items-center gap-2 text-white/80">
                  <Users className="w-4 h-4" />
                  <span className="text-sm font-medium" data-testid="text-total-votes">{totalVotes} total votes cast</span>
                </div>
              </div>
            )}
          </div>

          {isLoading ? (
            <div className="grid sm:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="bg-white/10 rounded-xl p-6 animate-pulse h-36" />
              ))}
            </div>
          ) : nominees.length === 0 ? (
            <Card className="border-0 shadow-xl">
              <CardContent className="p-12 text-center">
                <Trophy className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-[#1e3a5f] mb-2">Nominees Coming Soon!</h3>
                <p className="text-gray-500">Check back when voting opens to cast your vote for an amazing teacher.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {nominees.map((nominee, idx) => {
                const isLeader = idx === 0 && nominee.votes > 0;
                const hasVoted = votedIds.has(nominee.id);
                const links = getShareLink(nominee);
                
                return (
                  <motion.div
                    key={nominee.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Card className={`border-0 shadow-lg relative ${isLeader ? 'ring-2 ring-primary' : ''}`} data-testid={`card-nominee-${nominee.id}`}>
                      {isLeader && (
                        <div className="absolute -top-3 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                          <Trophy className="w-3 h-3" /> Leading
                        </div>
                      )}
                      <CardContent className="p-5">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <div className="w-8 h-8 rounded-full bg-[#1e3a5f] flex items-center justify-center flex-shrink-0">
                                <span className="text-white text-sm font-bold">{nominee.teacherName.charAt(0)}</span>
                              </div>
                              <div className="min-w-0">
                                <h3 className="font-bold text-[#1e3a5f] truncate" data-testid={`text-teacher-name-${nominee.id}`}>{nominee.teacherName}</h3>
                                <p className="text-xs text-gray-500 truncate" data-testid={`text-school-name-${nominee.id}`}>{nominee.schoolName}</p>
                              </div>
                            </div>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <div className="text-2xl font-bold text-[#1e3a5f]" data-testid={`text-votes-${nominee.id}`}>{nominee.votes}</div>
                            <div className="text-xs text-gray-400">votes</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 mt-4">
                          <Button
                            size="sm"
                            onClick={() => handleVote(nominee.id)}
                            disabled={voteMutation.isPending || hasVoted}
                            className={`rounded-full flex-1 ${hasVoted ? 'bg-green-600' : ''}`}
                            data-testid={`button-vote-${nominee.id}`}
                          >
                            {hasVoted ? (
                              <><CheckCircle2 className="w-4 h-4 mr-1" /> Voted</>
                            ) : (
                              <><Heart className="w-4 h-4 mr-1" /> Vote</>
                            )}
                          </Button>
                          <a
                            href={links.facebook}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover-elevate flex-shrink-0"
                            data-testid={`button-share-fb-${nominee.id}`}
                          >
                            <SiFacebook className="w-3.5 h-3.5" />
                          </a>
                          <a
                            href={links.twitter}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover-elevate flex-shrink-0"
                            data-testid={`button-share-x-${nominee.id}`}
                          >
                            <SiX className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}

          <div className="mt-8 text-center">
            <p className="text-blue-200 text-sm mb-3">Help your favorite teacher win - share with friends!</p>
            <div className="flex items-center justify-center gap-3">
              <a
                href={shareLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover-elevate"
                data-testid="button-share-all-facebook"
              >
                <SiFacebook className="w-4 h-4" />
              </a>
              <a
                href={shareLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover-elevate"
                data-testid="button-share-all-twitter"
              >
                <SiX className="w-4 h-4" />
              </a>
              <button
                onClick={copyToClipboard}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover-elevate"
                data-testid="button-copy-vote-link"
              >
                {copied ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-10">
            <div>
              <img 
                src={logoUrl} 
                alt="Tidy Transformations" 
                className="h-12 w-auto mb-4"
              />
              <p className="text-gray-600 text-sm mb-4">
                Organizing homes and hearts in Fredericksburg, Richmond, and surrounding areas.
              </p>
              <div className="flex items-center gap-3">
                <a 
                  href="https://www.facebook.com/profile.php?id=61556733680894" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover-elevate"
                  data-testid="link-facebook-footer"
                >
                  <SiFacebook className="w-4 h-4" />
                </a>
                <a 
                  href="https://www.pinterest.com/tidytransformationsva/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover-elevate"
                  data-testid="link-pinterest-footer"
                >
                  <SiPinterest className="w-4 h-4" />
                </a>
                <a 
                  href="https://nextdoor.com/pages/tidy-transformations-fredericksburg-va/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover-elevate"
                  data-testid="link-nextdoor-footer"
                >
                  <SiNextdoor className="w-4 h-4" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-[#1e3a5f] font-bold mb-4">Contact</h4>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  <a href="tel:5404211100" className="hover:text-primary transition-colors">(540) 421-1100</a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  <a href="mailto:tidytransformations2023@gmail.com" className="hover:text-primary transition-colors">tidytransformations2023@gmail.com</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[#1e3a5f] font-bold mb-4">Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="https://tidytransformationsva.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary transition-colors" data-testid="link-main-website">
                    Main Website
                  </a>
                </li>
                <li>
                  <a href="https://tidytransformationsva.com/book-now/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary transition-colors" data-testid="link-book-consultation">
                    Book a Consultation
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-100 mt-10 pt-6 text-center text-xs text-gray-500">
            © 2025 Tidy Transformations. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
