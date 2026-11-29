import React, { useState, useEffect } from 'react';
import { EventItem } from '../../types/database';
import { Gamepad2, Users, Music, Flame, Sparkles, Shirt, Palette, Shield, Compass, CheckCircle2, AlertCircle, Utensils } from 'lucide-react';
import { registrationStore, TreasureTeamSlot, GamingTeamSlot } from '../../lib/registrationStore';

interface EventSpecificFieldsProps {
  event: EventItem;
  participationCategory: string;
  setParticipationCategory: (val: string) => void;
  teamName: string;
  setTeamName: (val: string) => void;
  teamDetails: string;
  setTeamDetails: (val: string) => void;
  eventSpecificData: Record<string, any>;
  setEventSpecificData: React.Dispatch<React.SetStateAction<Record<string, any>>>;
  errors: Record<string, string>;
}

export const EventSpecificFields: React.FC<EventSpecificFieldsProps> = ({
  event,
  participationCategory,
  setParticipationCategory,
  teamName,
  setTeamName,
  teamDetails,
  setTeamDetails,
  eventSpecificData,
  setEventSpecificData,
  errors
}) => {
  const slug = event.slug;

  const [treasureSlots, setTreasureSlots] = useState<TreasureTeamSlot[]>(() =>
    registrationStore.getTreasureHuntingTeams()
  );
  const [gamingSlots, setGamingSlots] = useState<GamingTeamSlot[]>(() =>
    registrationStore.getGamingTeams()
  );

  useEffect(() => {
    if (slug === 'treasure-hunting') {
      registrationStore.getRegistrations().then(regs => {
        setTreasureSlots(registrationStore.getTreasureHuntingTeams(regs));
      });
    } else if (slug === 'gaming-tournament') {
      registrationStore.getRegistrations().then(regs => {
        setGamingSlots(registrationStore.getGamingTeams(regs));
      });
    }
  }, [slug]);

  // 1. GAMING TOURNAMENT (Free Fire & BGMI) — Visual Squad Cards Box (4 Players Max)
  if (slug === 'gaming-tournament') {
    const currentNorm = teamName.trim().toLowerCase();
    const matchedSlot = gamingSlots.find(s => s.teamName?.toLowerCase() === currentNorm);
    const isExistingSquad = Boolean(matchedSlot);
    const gameChoice = eventSpecificData.gameChoice || 'BGMI (Battlegrounds Mobile)';

    const handleSelectSquad = (slot: GamingTeamSlot) => {
      if (!slot.isFull) {
        setTeamName(slot.teamName);
        setEventSpecificData(prev => ({
          ...prev,
          gamingTeamName: slot.teamName,
          gameChoice: slot.gameChoice || prev.gameChoice || 'BGMI (Battlegrounds Mobile)',
        }));
      }
    };

    return (
      <div className="p-5 sm:p-6 rounded-2xl bg-white border-[1.5px] border-slate-900 shadow-sm space-y-5">
        {/* Clean Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#2B59FF]">
              <Gamepad2 className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-headline font-bold text-sm text-slate-950">
                Esports Battle Royale Tournament
              </h4>
              <p className="text-xs text-slate-500 font-display">
                4 players per squad • Every member registers &amp; pays individually
              </p>
            </div>
          </div>
          <span className="font-mono text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#FEF08A] text-slate-950 border border-slate-900">
            4 PLAYERS / SQUAD
          </span>
        </div>

        {/* 1. Game Selection */}
        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1.5 font-mono uppercase">
            Select Game <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            {['BGMI (Battlegrounds Mobile)', 'Free Fire Max'].map((game) => (
              <button
                key={game}
                type="button"
                onClick={() => setEventSpecificData(prev => ({ ...prev, gameChoice: game }))}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold border-[1.5px] border-slate-900 transition-all text-center ${
                  gameChoice === game
                    ? 'bg-slate-950 text-white shadow-sm'
                    : 'bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                {game}
              </button>
            ))}
          </div>
          {errors.gameChoice && <p className="text-xs text-red-600 mt-1 font-mono">{errors.gameChoice}</p>}
        </div>

        {/* 2. Visual Squads Box (Cards Grid) */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-xs font-bold text-slate-900 font-mono uppercase">
              Current Esports Squads (Click to Join or Claim):
            </label>
            <span className="text-xs text-slate-500 font-mono">
              Max 4 Players Per Squad
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-72 overflow-y-auto p-0.5">
            {/* Squad Cards */}
            {gamingSlots.map((slot) => {
              const isSelected = teamName.trim().toLowerCase() === slot.teamName.toLowerCase();
              const openCount = Math.max(0, 4 - slot.memberCount);

              return (
                <div
                  key={slot.slot}
                  onClick={() => handleSelectSquad(slot)}
                  className={`p-3 rounded-xl border-[1.5px] transition-all flex flex-col justify-between text-left select-none ${
                    isSelected
                      ? 'bg-blue-50/70 border-[#2B59FF] shadow-sm ring-2 ring-[#2B59FF]/20'
                      : slot.isFull
                      ? 'bg-slate-100 border-slate-300 opacity-60 cursor-not-allowed'
                      : 'bg-white border-slate-900 hover:border-[#2B59FF] hover:bg-slate-50 cursor-pointer'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-900 text-white">
                        SQUAD #{slot.slot}
                      </span>
                      <span className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                        slot.isFull
                          ? 'bg-red-50 text-red-700 border-red-200'
                          : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      }`}>
                        {slot.isFull ? 'FULL (4/4)' : `${slot.memberCount}/4 (${openCount} spots)`}
                      </span>
                    </div>

                    <div className="font-headline font-bold text-sm text-slate-950 truncate" title={slot.teamName}>
                      {slot.teamName}
                    </div>

                    <div className="text-[11px] font-mono text-slate-500">
                      {slot.gameChoice || 'Battle Royale'}
                    </div>
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between text-xs font-mono">
                    {/* Visual 4 Member Pips */}
                    <div className="flex items-center gap-1.5">
                      {[0, 1, 2, 3].map((idx) => (
                        <span
                          key={idx}
                          className={`w-2 h-2 rounded-full transition-colors ${
                            slot.members[idx] ? 'bg-[#2B59FF]' : 'bg-slate-300'
                          }`}
                          title={slot.members[idx] ? `Player ${idx + 1}: ${slot.members[idx].name}` : `Spot ${idx + 1}: Open`}
                        />
                      ))}
                    </div>

                    <span className={`font-bold text-[11px] ${isSelected ? 'text-[#2B59FF]' : slot.isFull ? 'text-slate-400' : 'text-slate-700'}`}>
                      {isSelected ? '✓ SELECTED' : slot.isFull ? 'CLOSED' : 'JOIN SQUAD →'}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* + Found New Squad Card */}
            <div
              onClick={() => {
                if (isExistingSquad) {
                  setTeamName('');
                }
              }}
              className={`p-3 rounded-xl border-[1.5px] border-dashed transition-all cursor-pointer flex flex-col items-center justify-center text-center min-h-[105px] select-none ${
                !isExistingSquad && teamName.trim()
                  ? 'bg-blue-50/50 border-[#2B59FF] ring-2 ring-[#2B59FF]/20'
                  : 'bg-slate-50/60 hover:bg-white border-slate-400 hover:border-slate-900'
              }`}
            >
              <span className="font-bold text-xs text-[#2B59FF] block">
                + Found New Squad
              </span>
              <span className="text-[11px] text-slate-500 font-mono mt-0.5">
                Type your squad name below
              </span>
            </div>
          </div>
        </div>

        {/* 3. Squad Name Field */}
        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1 font-mono uppercase">
            Official Squad / Clan Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={teamName}
            onChange={(e) => {
              const val = e.target.value;
              setTeamName(val);
              setEventSpecificData(prev => ({ ...prev, gamingTeamName: val }));
            }}
            placeholder="e.g. Soul Reapers Esports / GodLike X (or click squad above)"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border-[1.5px] border-slate-900 focus:border-[#2B59FF] text-xs sm:text-sm text-slate-950 font-bold focus:outline-none"
          />

          {/* Dynamic Helper Guidance */}
          {teamName.trim() && (
            <div className="mt-1.5 font-mono text-xs">
              {matchedSlot ? (
                matchedSlot.isFull ? (
                  <p className="text-red-600 font-bold flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Squad "{matchedSlot.teamName}" is already full with 4 members.</span>
                  </p>
                ) : (
                  <p className="text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Joining Squad "{matchedSlot.teamName}" as Member #{matchedSlot.memberCount + 1} of 4 ({4 - matchedSlot.memberCount} spots open).</span>
                  </p>
                )
              ) : (
                <p className="text-[#2B59FF] font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Founding new Squad "{teamName}" as Captain (Player 1 of 4). Share this exact name with your teammates!</span>
                </p>
              )}
            </div>
          )}

          {errors.teamName && <p className="text-xs text-red-600 mt-1 font-mono font-bold">{errors.teamName}</p>}
        </div>

        {/* 4. Individual Player Credentials */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1 font-mono uppercase">
              In-Game Name (IGN) <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={eventSpecificData.gameIgn || ''}
              onChange={(e) => setEventSpecificData(prev => ({ ...prev, gameIgn: e.target.value }))}
              placeholder="e.g. Mortal_007"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border-[1.5px] border-slate-900 focus:border-[#2B59FF] font-mono text-xs text-slate-950 font-bold focus:outline-none"
            />
            {errors.gameIgn && <p className="text-[10px] text-red-600 mt-0.5 font-mono">{errors.gameIgn}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1 font-mono uppercase">
              Character UID / Player ID <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={eventSpecificData.gameId || ''}
              onChange={(e) => setEventSpecificData(prev => ({ ...prev, gameId: e.target.value }))}
              placeholder="e.g. 5183920194"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border-[1.5px] border-slate-900 focus:border-[#2B59FF] font-mono text-xs text-slate-950 font-bold focus:outline-none"
            />
            {errors.gameId && <p className="text-[10px] text-red-600 mt-0.5 font-mono">{errors.gameId}</p>}
          </div>
        </div>
      </div>
    );
  }

  // 2. RAMP WALK / FASHION SHOW — Waste to Wow OR Divas & Beasts, No Max Seat Limit
  if (slug === 'ramp-walk-fashion-show') {
    const selectedTheme = eventSpecificData.rampWalkTheme || 'Waste to Wow (Eco / Upcycled Couture)';

    return (
      <div className="p-6 rounded-2xl bg-[#EDE9FE]/60 border-[1.5px] border-slate-900 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-purple-950 text-xs font-black uppercase tracking-wider">
            <Shirt className="w-4 h-4 text-purple-700" />
            <span>Ramp Walk / Fashion Show Runway Entry</span>
          </div>
          <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#FEF08A] text-slate-950 border border-slate-900">
            NO MAX SEAT • OPEN RUNWAY
          </span>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1.5">
            Select Runway Theme <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                id: 'Waste to Wow',
                title: 'Waste to Wow',
                tag: 'Eco / Upcycled Couture',
                desc: 'Creative sustainable fashion crafted from recycled materials, bio-fabrics, and repurposed textiles.'
              },
              {
                id: 'Divas and Beasts',
                title: 'Divas and Beasts',
                tag: 'Avant-Garde & Fantasy Glamour',
                desc: 'High drama, mythic creatures, royalty, ferocious chic, and avant-garde theatrical couture.'
              }
            ].map((theme) => {
              const active = selectedTheme.startsWith(theme.id);
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setEventSpecificData(prev => ({ ...prev, rampWalkTheme: `${theme.title} (${theme.tag})` }))}
                  className={`text-left p-3.5 rounded-xl border-[1.5px] border-slate-900 transition-all ${
                    active ? 'bg-slate-950 text-white shadow-sm' : 'bg-white text-slate-900 hover:bg-purple-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-headline font-bold text-sm">{theme.title}</span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${active ? 'bg-[#FEF08A] text-slate-950' : 'bg-slate-100 text-slate-700'}`}>
                      {theme.tag}
                    </span>
                  </div>
                  <p className={`text-xs mt-1 leading-snug ${active ? 'text-slate-300' : 'text-slate-600'}`}>
                    {theme.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1">
            Costume Concept &amp; Background Audio Track Note
          </label>
          <input
            type="text"
            value={eventSpecificData.audioTrack || ''}
            onChange={(e) => setEventSpecificData(prev => ({ ...prev, audioTrack: e.target.value }))}
            placeholder="e.g. Track name or aesthetic theme description for runway walk"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border-[1.5px] border-slate-900 focus:border-[#2B59FF] text-xs sm:text-sm text-slate-950 focus:outline-none"
          />
        </div>
      </div>
    );
  }

  // 3. MODEL REPRESENTATION & POSTER MAKING — Theme Indian Knowledge System (IKS)
  if (slug === 'model-presentation' || slug === 'poster-making') {
    const isModel = slug === 'model-presentation';
    const defaultFormat = isModel ? 'Working / Static 3D Model' : 'Scientific / Cultural Poster (A1/A2)';
    const selectedFormat = eventSpecificData.iksFormat || defaultFormat;

    return (
      <div className="p-6 rounded-2xl bg-[#D1FAE5]/60 border-[1.5px] border-slate-900 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-950 text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-emerald-700" />
            <span>{isModel ? 'Model Representation' : 'Poster Making'} (Official Entry)</span>
          </div>
          <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-slate-900 text-slate-950">
            THEME: IKS
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-white border border-emerald-300 font-mono text-xs text-emerald-900">
          <span className="font-bold">Official University Theme:</span> Indian Knowledge System (IKS) / Bhartiya Gyan Parampara (Indigenous Sciences, Vedic Math, Sustainable Heritage Architecture &amp; Traditional Medicine).
          <div className="mt-2 pt-2 border-t border-emerald-200 text-[11px] flex flex-wrap items-center justify-between gap-1">
            <span><strong>Coordinator:</strong> Shreya Shukla (+91 98355 38299)</span>
            <span><strong>Faculty:</strong> Dr. Asha Puran Mam</span>
            <span><strong>Members:</strong> Supriya, Nayan</span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1.5">
            Presentation Medium / Format <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            {[isModel ? 'Working / Static 3D Model' : 'Scientific / Cultural Poster (A1/A2)'].map((fmt) => (
              <button
                key={fmt}
                type="button"
                className="py-2.5 px-3 rounded-xl text-xs font-bold border-[1.5px] border-slate-900 bg-slate-950 text-white shadow-sm"
              >
                {fmt}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1">
            {isModel ? 'Model / Prototype Title' : 'Research / Poster Title'} <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={eventSpecificData.iksProjectTitle !== undefined ? eventSpecificData.iksProjectTitle : teamName}
            onChange={(e) => {
              const val = e.target.value;
              setTeamName(val);
              setEventSpecificData(prev => ({ ...prev, iksProjectTitle: val }));
            }}
            placeholder={isModel ? "e.g. Working Solar Telemetry & Vedic Irrigation Model" : "e.g. Vedic Geometry in Ancient Temple Acoustics"}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border-[1.5px] border-slate-900 focus:border-[#2B59FF] text-xs sm:text-sm text-slate-950 font-bold focus:outline-none"
          />
          {errors.teamName && <p className="text-xs text-red-600 mt-1">{errors.teamName}</p>}
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1">
            Team Members (1 to 4 Members Permitted)
          </label>
          <textarea
            rows={2}
            value={eventSpecificData.iksTeamMembers || ''}
            onChange={(e) => {
              const val = e.target.value;
              setTeamDetails(val);
              setEventSpecificData(prev => ({ ...prev, iksTeamMembers: val }));
            }}
            placeholder="List member names and ID numbers (or leave blank if solo)..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border-[1.5px] border-slate-900 focus:border-[#2B59FF] text-xs text-slate-950 focus:outline-none resize-none font-mono"
          />
        </div>
      </div>
    );
  }

  // 4. FACE PAINTING OR TATTOO MAKING
  if (slug === 'face-painting') {
    const selectedFormat = eventSpecificData.faceArtCategory || 'Face Painting';

    return (
      <div className="p-6 rounded-2xl bg-[#FCE7F3]/60 border-[1.5px] border-slate-900 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-pink-900 text-xs font-black uppercase tracking-wider">
            <Palette className="w-4 h-4 text-pink-700" />
            <span>Face Painting or Tattoo Making (Body Art)</span>
          </div>
          <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-slate-900 text-slate-950">
            CREATIVE ARTS
          </span>
        </div>

        {/* Coordinators & Members Info */}
        <div className="p-3 rounded-xl bg-white border border-pink-300 font-mono text-[11px] text-pink-950 flex flex-wrap items-center justify-between gap-1.5">
          <span><strong>Coordinator:</strong> Banisha Kumari (+91 98355 24791)</span>
          <span><strong>Faculty:</strong> Mrs. Pinky Kumari</span>
          <span><strong>Members:</strong> Shruti, Shreya</span>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1.5">
            Participation Format <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            {['Face Painting', 'Tattoo Making (Temporary Body Art)'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setEventSpecificData(prev => ({ ...prev, faceArtCategory: cat }))}
                className={`py-2 px-3 rounded-xl text-xs font-bold border-[1.5px] border-slate-900 transition-all ${
                  selectedFormat === cat
                    ? 'bg-slate-950 text-white shadow-sm'
                    : 'bg-white text-slate-800 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1">
            Model / Canvas Partner Name (Mandatory) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={eventSpecificData.modelPartnerName || ''}
            onChange={(e) => {
              const val = e.target.value;
              setTeamDetails(val);
              setEventSpecificData(prev => ({ ...prev, modelPartnerName: val }));
            }}
            placeholder="e.g. Shalini Roy (Model Companion)"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border-[1.5px] border-slate-900 focus:border-[#2B59FF] text-xs sm:text-sm text-slate-950 focus:outline-none"
          />
          {errors.teamDetails && <p className="text-xs text-red-600 mt-1">{errors.teamDetails}</p>}
        </div>
      </div>
    );
  }

  // 5. FOOD FEST & FLEA MARKET (DEPARTMENTAL FOOD STALLS)
  if (slug === 'food-fest-flea-market') {
    return (
      <div className="p-6 rounded-2xl bg-[#FEF08A]/30 border-[1.5px] border-slate-900 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-amber-950 text-xs font-black uppercase tracking-wider">
            <Utensils className="w-4 h-4 text-amber-700" />
            <span>Departmental Food Stall Registration</span>
          </div>
          <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-slate-900 text-slate-950">
            FEE: ₹999 / STALL
          </span>
        </div>

        {/* 3 Strict Guidelines Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
          <div className="p-3 rounded-xl bg-white border border-slate-300">
            <span className="text-slate-500 block text-[10px] font-bold uppercase">Stall Quota:</span>
            <strong className="text-slate-950 text-xs sm:text-sm">1 Stall / Department</strong>
          </div>
          <div className="p-3 rounded-xl bg-white border border-slate-300">
            <span className="text-slate-500 block text-[10px] font-bold uppercase">Team Size:</span>
            <strong className="text-slate-950 text-xs sm:text-sm">Only 5 Members</strong>
          </div>
          <div className="p-3 rounded-xl bg-white border border-slate-300">
            <span className="text-slate-500 block text-[10px] font-bold uppercase">Registration Fee:</span>
            <strong className="text-[#2B59FF] text-xs sm:text-sm">₹999 Per Stall</strong>
          </div>
        </div>

        {/* Coordinator Footnote */}
        <div className="p-3 rounded-xl bg-white border border-amber-300 font-mono text-[11px] text-amber-950 flex flex-wrap items-center justify-between gap-1.5">
          <span><strong>Student Coordinator:</strong> Meenu Mahato (+91 62969 82899)</span>
          <span><strong>Faculty In-Charge:</strong> Dr. Rachna Kumari</span>
        </div>

        {/* Stall Name / Theme */}
        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1">
            Department &amp; Food Stall Concept / Theme <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={eventSpecificData.foodStallName !== undefined ? eventSpecificData.foodStallName : teamName}
            onChange={(e) => {
              const val = e.target.value;
              setTeamName(val);
              setEventSpecificData(prev => ({ ...prev, foodStallName: val }));
            }}
            placeholder="e.g. Dept of Agriculture — Organic Jharkhand Millet Delicacies"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border-[1.5px] border-slate-900 focus:border-[#2B59FF] text-xs sm:text-sm text-slate-950 font-bold focus:outline-none"
          />
          {errors.teamName && <p className="text-xs text-red-600 mt-1">{errors.teamName}</p>}
        </div>

        {/* 5 Stall Members */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-bold text-slate-800">
              Food Stall Members (Strictly 5 Members Allowed) <span className="text-red-500">*</span>
            </label>
            <span className="font-mono text-[10px] text-slate-500">5 Members Mandatory</span>
          </div>
          <textarea
            rows={5}
            value={eventSpecificData.foodStallMembers !== undefined ? eventSpecificData.foodStallMembers : teamDetails}
            onChange={(e) => {
              const val = e.target.value;
              setTeamDetails(val);
              setEventSpecificData(prev => ({ ...prev, foodStallMembers: val }));
            }}
            placeholder={"1. Lead/In-Charge: Full Name (Roll No / ID)\n2. Member 2: Full Name (Roll No / ID)\n3. Member 3: Full Name (Roll No / ID)\n4. Member 4: Full Name (Roll No / ID)\n5. Member 5: Full Name (Roll No / ID)"}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border-[1.5px] border-slate-900 focus:border-[#2B59FF] text-xs text-slate-950 focus:outline-none resize-none font-mono leading-relaxed"
          />
          {errors.teamDetails && <p className="text-xs text-red-600 mt-1">{errors.teamDetails}</p>}
        </div>
      </div>
    );
  }

  // 5. DANCE COMPETITION
  if (slug === 'dance-competition') {
    return (
      <div className="p-6 rounded-2xl bg-[#FCE7F3]/50 border-[1.5px] border-slate-900 space-y-4">
        <div className="flex items-center gap-2 text-pink-900 text-xs font-bold uppercase tracking-wider">
          <Music className="w-4 h-4 text-pink-700" />
          <span>Dance Competition Format</span>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1.5">
            Performance Category <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-3 gap-3">
            {['Solo', 'Duo', 'Group'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setParticipationCategory(cat)}
                className={`py-2 px-3 rounded-xl text-xs font-bold border-[1.5px] border-slate-900 transition-all ${
                  participationCategory === cat
                    ? 'bg-slate-950 text-white shadow-sm'
                    : 'bg-white text-slate-800 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {(participationCategory === 'Duo' || participationCategory === 'Group') && (
          <div className="space-y-4 pt-2">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Group / Crew Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="e.g. Rhythm Shockers"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border-[1.5px] border-slate-900 focus:border-[#2B59FF] text-xs sm:text-sm text-slate-950 focus:outline-none"
              />
              {errors.teamName && <p className="text-xs text-red-600 mt-1">{errors.teamName}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Team Member Names &amp; Student IDs <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={3}
                value={teamDetails}
                onChange={(e) => setTeamDetails(e.target.value)}
                placeholder="List full name and ID card numbers of all team members..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border-[1.5px] border-slate-900 focus:border-[#2B59FF] text-xs sm:text-sm text-slate-950 focus:outline-none resize-none font-medium"
              />
              {errors.teamDetails && <p className="text-xs text-red-600 mt-1">{errors.teamDetails}</p>}
            </div>
          </div>
        )}
      </div>
    );
  }

  // 6. SINGING COMPETITION
  if (slug === 'singing-competition') {
    return (
      <div className="p-6 rounded-2xl bg-[#EDE9FE]/50 border-[1.5px] border-slate-900 space-y-4">
        <div className="flex items-center gap-2 text-purple-900 text-xs font-bold uppercase tracking-wider">
          <Music className="w-4 h-4 text-purple-700" />
          <span>Singing Competition Format</span>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1.5">
            Category <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            {['Solo', 'Duo'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setParticipationCategory(cat)}
                className={`py-2 px-3 rounded-xl text-xs font-bold border-[1.5px] border-slate-900 transition-all ${
                  participationCategory === cat
                    ? 'bg-slate-950 text-white shadow-sm'
                    : 'bg-white text-slate-800 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {participationCategory === 'Duo' && (
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Partner's Full Name &amp; ID Number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={teamDetails}
              onChange={(e) => setTeamDetails(e.target.value)}
              placeholder="e.g. Shalini Roy (ID: YBN/2023/SCI-104)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border-[1.5px] border-slate-900 focus:border-[#2B59FF] text-xs sm:text-sm text-slate-950 focus:outline-none"
            />
            {errors.teamDetails && <p className="text-xs text-red-600 mt-1">{errors.teamDetails}</p>}
          </div>
        )}
      </div>
    );
  }

  // 7. TREASURE HUNTING (6 Teams Cap • 5 Members Each)
  if (slug === 'treasure-hunting') {
    const occupiedCount = treasureSlots.filter(s => s.teamName !== null).length;
    const currentNorm = teamName.trim().toLowerCase();
    const matchedSlot = treasureSlots.find(s => s.teamName?.toLowerCase() === currentNorm);
    const isJoiningExisting = Boolean(matchedSlot);
    const isNewTeamBlocked = !isJoiningExisting && occupiedCount >= 6 && teamName.trim() !== '';

    return (
      <div className="p-6 rounded-2xl bg-[#FEF08A]/60 border-[1.5px] border-slate-900 space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-slate-950 text-xs font-black uppercase tracking-wider">
            <Compass className="w-4 h-4 text-[#2B59FF]" />
            <span>Treasure Hunting — 6 Team Rosters (5 Members Each)</span>
          </div>
          <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white border border-slate-900 text-slate-950">
            {occupiedCount} / 6 TEAMS FORMED
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-white border border-amber-300 font-mono text-xs text-amber-900 space-y-1">
          <div className="font-bold flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-amber-700" />
            <span>How Team Registration Works:</span>
          </div>
          <p className="text-[11px] leading-relaxed text-amber-800">
            Treasure hunting is strictly limited to 6 teams of 5 members. Each teammate registers with their pass.
            Click an open team below to join, or click an empty slot to create your new team name!
          </p>
        </div>

        {/* 6 Team Slots Visual Picker */}
        <div>
          <label className="block text-xs font-bold font-mono text-slate-900 mb-2 uppercase">
            Official 6 Team Slots (Click to Select or Claim):
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {treasureSlots.map((slot) => {
              const isOccupied = slot.teamName !== null;
              const isSelected = isOccupied && teamName.trim().toLowerCase() === slot.teamName?.toLowerCase();
              const openCount = Math.max(0, 5 - slot.memberCount);

              return (
                <div
                  key={slot.slot}
                  onClick={() => {
                    if (isOccupied && !slot.isFull) {
                      setTeamName(slot.teamName!);
                    } else if (!isOccupied) {
                      if (!teamName.trim() || isJoiningExisting) {
                        setTeamName(`Team ${slot.slot}`);
                      }
                    }
                  }}
                  className={`p-3 rounded-xl border-[1.5px] transition-all cursor-pointer text-left flex flex-col justify-between ${
                    isSelected
                      ? 'bg-white border-[#2B59FF] shadow-sm ring-2 ring-[#2B59FF]/30'
                      : isOccupied
                      ? slot.isFull
                        ? 'bg-slate-100 border-slate-300 opacity-60 cursor-not-allowed'
                        : 'bg-white border-slate-900 hover:border-[#2B59FF]'
                      : 'bg-[#FEF08A]/30 border-dashed border-slate-900/60 hover:bg-white'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold px-1.5 py-0.2 rounded bg-slate-900 text-white">
                        SLOT {slot.slot}
                      </span>
                      <span className={`font-mono text-[9px] font-bold px-1.5 py-0.2 rounded ${
                        slot.isFull
                          ? 'bg-red-100 text-red-700'
                          : isOccupied
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {slot.isFull ? 'FULL (5/5)' : isOccupied ? `${slot.memberCount}/5 (${openCount} spots)` : 'OPEN SLOT'}
                      </span>
                    </div>

                    <div className="font-bold text-slate-950 text-xs truncate">
                      {isOccupied ? slot.teamName : `Empty Slot #${slot.slot}`}
                    </div>

                    <div className="font-mono text-[10px] text-slate-500 truncate">
                      {isOccupied ? `${openCount} spots remaining` : '5 spots available'}
                    </div>
                  </div>

                  <div className="mt-2 pt-2 border-t border-slate-200/80 flex items-center justify-between text-[10px] font-mono">
                    {/* Visual 5 Member Dots */}
                    <div className="flex items-center gap-1">
                      {[0, 1, 2, 3, 4].map(idx => (
                        <span
                          key={idx}
                          className={`w-1.5 h-1.5 rounded-full ${
                            slot.members[idx] ? 'bg-[#2B59FF]' : 'bg-slate-300'
                          }`}
                        />
                      ))}
                    </div>

                    <span className="font-bold text-[#2B59FF]">
                      {isSelected ? '✓ SELECTED' : isOccupied ? (slot.isFull ? 'CLOSED' : 'JOIN →') : 'CREATE +'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team Name Input with Live Dynamic Helper */}
        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1">
            Official Team Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            placeholder="e.g. The Cryptic Voyagers or click slot above"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border-[1.5px] border-slate-900 focus:border-[#2B59FF] text-xs sm:text-sm text-slate-950 font-bold focus:outline-none"
          />

          {/* Dynamic Helper Guidance */}
          {teamName.trim() && (
            <div className="mt-1.5">
              {matchedSlot ? (
                matchedSlot.isFull ? (
                  <p className="font-mono text-xs text-red-600 font-bold flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Team "{matchedSlot.teamName}" is already full with 5 members.</span>
                  </p>
                ) : (
                  <p className="font-mono text-xs text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Joining Team "{matchedSlot.teamName}" as Member #{matchedSlot.memberCount + 1} of 5 ({5 - matchedSlot.memberCount} spots open).</span>
                  </p>
                )
              ) : isNewTeamBlocked ? (
                <p className="font-mono text-xs text-red-600 font-bold flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>All 6 team slots have already been created. Please select an existing open team above.</span>
                </p>
              ) : (
                <p className="font-mono text-xs text-[#2B59FF] font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Founding new Team "{teamName}" as Team Captain (Slot #{occupiedCount + 1} of 6).</span>
                </p>
              )}
            </div>
          )}

          {errors.teamName && <p className="text-xs text-red-600 mt-1 font-bold">{errors.teamName}</p>}
        </div>

        {/* Teammates Roster Details */}
        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1">
            Team Member Roster / Roll Numbers (Optional if Teammates Register Separately)
          </label>
          <textarea
            rows={3}
            value={teamDetails}
            onChange={(e) => setTeamDetails(e.target.value)}
            placeholder="List your 4 teammates (e.g. 1. Amit Kumar - YBN/..., 2. Priya - YBN/...)&#10;Teammates can also register themselves using your exact Team Name above!"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border-[1.5px] border-slate-900 focus:border-[#2B59FF] text-xs sm:text-sm text-slate-950 focus:outline-none resize-none font-mono"
          />
          {errors.teamDetails && <p className="text-xs text-red-600 mt-1">{errors.teamDetails}</p>}
        </div>
      </div>
    );
  }

  return null;
};
