import React, { useState, useMemo } from 'react';

const OntologyVisualization = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedNode, setSelectedNode] = useState(null);
  const [viewMode, setViewMode] = useState('overview');

  const nodeCategories = {
    BusinessEntity: { color: '#3B82F6', icon: '🏢', count: 10 },
    Stakeholder: { color: '#10B981', icon: '👥', count: 7 },
    GovernanceBody: { color: '#8B5CF6', icon: '⚖️', count: 6 },
    LegalDocument: { color: '#F59E0B', icon: '📄', count: 12 },
    Transaction: { color: '#EF4444', icon: '💼', count: 8 },
    LegalConcept: { color: '#EC4899', icon: '📚', count: 10 },
    Right: { color: '#06B6D4', icon: '✓', count: 7 },
    Obligation: { color: '#F97316', icon: '📋', count: 4 },
    CapitalInstrument: { color: '#84CC16', icon: '💰', count: 7 },
    RegulatoryRequirement: { color: '#6366F1', icon: '📜', count: 6 }
  };

  const nodes = {
    BusinessEntity: [
      { id: 'be_001', label: 'Corporation', desc: 'Separate legal entity with limited liability' },
      { id: 'be_002', label: 'LLC', desc: 'Hybrid entity combining liability protection with tax flexibility' },
      { id: 'be_003', label: 'General Partnership', desc: 'Association of co-owners with joint liability' },
      { id: 'be_004', label: 'Limited Partnership', desc: 'Partnership with general and limited partners' },
      { id: 'be_005', label: 'LLP', desc: 'Partnership with partner liability protection' },
      { id: 'be_006', label: 'Sole Proprietorship', desc: 'Simplest form, no separation from owner' },
      { id: 'be_007', label: 'Joint Venture', desc: 'Business arrangement for specific project' },
      { id: 'be_008', label: 'Cooperative', desc: 'Member-owned and democratically controlled' },
      { id: 'be_009', label: 'Holding Company', desc: 'Controls other companies through ownership' },
      { id: 'be_010', label: 'Subsidiary', desc: 'Controlled by parent company' }
    ],
    Stakeholder: [
      { id: 'sh_001', label: 'Shareholder', desc: 'Owner of shares in corporation' },
      { id: 'sh_002', label: 'Member (LLC)', desc: 'Owner of membership interest' },
      { id: 'sh_003', label: 'Partner', desc: 'Owner in partnership' },
      { id: 'sh_004', label: 'Director', desc: 'Elected to oversee corporation' },
      { id: 'sh_005', label: 'Officer', desc: 'Manages day-to-day operations' },
      { id: 'sh_006', label: 'Creditor', desc: 'Party owed obligations' },
      { id: 'sh_007', label: 'Registered Agent', desc: 'Receives legal documents' }
    ],
    GovernanceBody: [
      { id: 'gb_001', label: 'Board of Directors', desc: 'Governing body for major decisions' },
      { id: 'gb_002', label: 'Shareholders Meeting', desc: 'Assembly for shareholder votes' },
      { id: 'gb_003', label: 'Audit Committee', desc: 'Oversees financial reporting' },
      { id: 'gb_004', label: 'Compensation Committee', desc: 'Sets executive compensation' },
      { id: 'gb_005', label: 'Executive Committee', desc: 'Acts between board meetings' },
      { id: 'gb_006', label: 'Management Committee', desc: 'Governs LLC/Partnership operations' }
    ],
    LegalDocument: [
      { id: 'ld_001', label: 'Articles of Incorporation', desc: 'Creates corporation' },
      { id: 'ld_002', label: 'Bylaws', desc: 'Internal governance rules' },
      { id: 'ld_003', label: 'Operating Agreement', desc: 'LLC governing document' },
      { id: 'ld_004', label: 'Partnership Agreement', desc: 'Partner terms contract' },
      { id: 'ld_005', label: 'Shareholder Agreement', desc: 'Contract among shareholders' },
      { id: 'ld_006', label: 'Stock Certificate', desc: 'Evidence of share ownership' },
      { id: 'ld_007', label: 'Board Resolution', desc: 'Formal board decision' },
      { id: 'ld_008', label: 'Certificate of Good Standing', desc: 'State compliance confirmation' },
      { id: 'ld_009', label: 'Annual Report', desc: 'Periodic state filing' },
      { id: 'ld_010', label: 'Merger Agreement', desc: 'Terms of merger transaction' },
      { id: 'ld_011', label: 'Stock Purchase Agreement', desc: 'Stock sale contract' },
      { id: 'ld_012', label: 'Asset Purchase Agreement', desc: 'Asset sale contract' }
    ],
    Transaction: [
      { id: 'tr_001', label: 'Merger', desc: 'Combination into single entity' },
      { id: 'tr_002', label: 'Acquisition', desc: 'Purchase of controlling interest' },
      { id: 'tr_003', label: 'IPO', desc: 'First public share offering' },
      { id: 'tr_004', label: 'Private Placement', desc: 'Sale to select investors' },
      { id: 'tr_005', label: 'VC Financing', desc: 'Venture capital investment' },
      { id: 'tr_006', label: 'Spin-Off', desc: 'Creation of independent company' },
      { id: 'tr_007', label: 'Dissolution', desc: 'Legal termination of entity' },
      { id: 'tr_008', label: 'Recapitalization', desc: 'Capital structure change' }
    ],
    LegalConcept: [
      { id: 'lc_001', label: 'Fiduciary Duty', desc: 'Highest standard of care' },
      { id: 'lc_002', label: 'Duty of Care', desc: 'Reasonable prudence obligation' },
      { id: 'lc_003', label: 'Duty of Loyalty', desc: 'Avoid conflicts, act in best interest' },
      { id: 'lc_004', label: 'Business Judgment Rule', desc: 'Presumption of proper decision' },
      { id: 'lc_005', label: 'Limited Liability', desc: 'Owner protection from entity debts' },
      { id: 'lc_006', label: 'Piercing Corporate Veil', desc: 'Disregard of entity separation' },
      { id: 'lc_007', label: 'Ultra Vires', desc: 'Acts beyond authority' },
      { id: 'lc_008', label: 'Derivative Action', desc: 'Suit on behalf of entity' },
      { id: 'lc_009', label: 'Appraisal Rights', desc: 'Right to fair value' },
      { id: 'lc_010', label: 'Corporate Opportunity', desc: 'Cannot take entity opportunities' }
    ],
    Right: [
      { id: 'rt_001', label: 'Voting Rights', desc: 'Right to vote on matters' },
      { id: 'rt_002', label: 'Dividend Rights', desc: 'Right to receive profits' },
      { id: 'rt_003', label: 'Inspection Rights', desc: 'Right to examine records' },
      { id: 'rt_004', label: 'Preemptive Rights', desc: 'Right to maintain ownership %' },
      { id: 'rt_005', label: 'Liquidation Rights', desc: 'Right to dissolution assets' },
      { id: 'rt_006', label: 'Tag-Along Rights', desc: 'Right to join majority sale' },
      { id: 'rt_007', label: 'Drag-Along Rights', desc: 'Force minority to sell' }
    ],
    Obligation: [
      { id: 'ob_001', label: 'Capital Contribution', desc: 'Duty to contribute capital' },
      { id: 'ob_002', label: 'Non-Competition', desc: 'Restriction on competition' },
      { id: 'ob_003', label: 'Confidentiality', desc: 'Protect confidential info' },
      { id: 'ob_004', label: 'Disclosure', desc: 'Duty to provide information' }
    ],
    CapitalInstrument: [
      { id: 'ci_001', label: 'Common Stock', desc: 'Basic equity security' },
      { id: 'ci_002', label: 'Preferred Stock', desc: 'Equity with preferences' },
      { id: 'ci_003', label: 'Convertible Note', desc: 'Debt converting to equity' },
      { id: 'ci_004', label: 'SAFE', desc: 'Future equity agreement' },
      { id: 'ci_005', label: 'Membership Interest', desc: 'LLC ownership stake' },
      { id: 'ci_006', label: 'Partnership Interest', desc: 'Partnership ownership' },
      { id: 'ci_007', label: 'Stock Option', desc: 'Right to buy shares' }
    ],
    RegulatoryRequirement: [
      { id: 'rr_001', label: 'Formation Filing', desc: 'Create entity with state' },
      { id: 'rr_002', label: 'Annual Report', desc: 'Maintain good standing' },
      { id: 'rr_003', label: 'Foreign Qualification', desc: 'Operate in other states' },
      { id: 'rr_004', label: 'Securities Registration', desc: 'Register or claim exemption' },
      { id: 'rr_005', label: 'Antitrust Notification', desc: 'Pre-merger notification' },
      { id: 'rr_006', label: 'Beneficial Ownership', desc: 'Report beneficial owners' }
    ]
  };

  const keyRelationships = [
    { from: 'Corporation', to: 'Board of Directors', label: 'governed by', type: 'governance' },
    { from: 'Shareholder', to: 'Corporation', label: 'owns', type: 'ownership' },
    { from: 'Director', to: 'Fiduciary Duty', label: 'owes', type: 'legal' },
    { from: 'Corporation', to: 'Limited Liability', label: 'provides', type: 'legal' },
    { from: 'Articles of Incorporation', to: 'Corporation', label: 'creates', type: 'documentary' },
    { from: 'Merger Agreement', to: 'Merger', label: 'documents', type: 'documentary' },
    { from: 'Preferred Stock', to: 'Common Stock', label: 'priority over', type: 'legal' },
    { from: 'VC Financing', to: 'Preferred Stock', label: 'uses', type: 'transactional' }
  ];

  const filteredNodes = useMemo(() => {
    if (selectedCategory === 'all') {
      return Object.entries(nodes).flatMap(([cat, items]) =>
        items.map(item => ({ ...item, category: cat }))
      );
    }
    return nodes[selectedCategory]?.map(item => ({ ...item, category: selectedCategory })) || [];
  }, [selectedCategory]);

  const stats = {
    totalNodes: 66,
    totalEdges: 115,
    categories: 10,
    avgConnections: 3.5
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Commercial Law Ontology</h1>
          <p className="text-gray-400">Business Entities Property Graph - Knowledge Management</p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-blue-400">{stats.totalNodes}</div>
            <div className="text-sm text-gray-400">Total Nodes</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-green-400">{stats.totalEdges}</div>
            <div className="text-sm text-gray-400">Total Edges</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-purple-400">{stats.categories}</div>
            <div className="text-sm text-gray-400">Categories</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-yellow-400">{stats.avgConnections}</div>
            <div className="text-sm text-gray-400">Avg Connections</div>
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setViewMode('overview')}
            className={`px-4 py-2 rounded-lg transition-colors ${viewMode === 'overview' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
          >
            Category Overview
          </button>
          <button
            onClick={() => setViewMode('nodes')}
            className={`px-4 py-2 rounded-lg transition-colors ${viewMode === 'nodes' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
          >
            Browse Nodes
          </button>
          <button
            onClick={() => setViewMode('relationships')}
            className={`px-4 py-2 rounded-lg transition-colors ${viewMode === 'relationships' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'}`}
          >
            Key Relationships
          </button>
        </div>

        {/* Category Overview */}
        {viewMode === 'overview' && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {Object.entries(nodeCategories).map(([name, info]) => (
              <div
                key={name}
                onClick={() => { setSelectedCategory(name); setViewMode('nodes'); }}
                className="bg-gray-800 rounded-xl p-4 cursor-pointer hover:bg-gray-750 transition-all hover:scale-105 border-2 border-transparent hover:border-opacity-50"
                style={{ '--hover-border': info.color, borderColor: 'transparent' }}
              >
                <div className="text-3xl mb-2">{info.icon}</div>
                <div className="font-semibold text-sm" style={{ color: info.color }}>
                  {name.replace(/([A-Z])/g, ' $1').trim()}
                </div>
                <div className="text-2xl font-bold mt-1">{info.count}</div>
                <div className="text-xs text-gray-500">nodes</div>
              </div>
            ))}
          </div>
        )}

        {/* Node Browser */}
        {viewMode === 'nodes' && (
          <div>
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-6">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                  selectedCategory === 'all' ? 'bg-white text-gray-900' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                All ({stats.totalNodes})
              </button>
              {Object.entries(nodeCategories).map(([name, info]) => (
                <button
                  key={name}
                  onClick={() => setSelectedCategory(name)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-colors flex items-center gap-1.5`}
                  style={{
                    backgroundColor: selectedCategory === name ? info.color : '#374151',
                    color: selectedCategory === name ? 'white' : '#9CA3AF'
                  }}
                >
                  <span>{info.icon}</span>
                  <span>{name.replace(/([A-Z])/g, ' $1').trim()}</span>
                  <span className="opacity-70">({info.count})</span>
                </button>
              ))}
            </div>

            {/* Node Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredNodes.map((node) => (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(selectedNode?.id === node.id ? null : node)}
                  className={`bg-gray-800 rounded-lg p-4 cursor-pointer transition-all hover:bg-gray-750 border-l-4`}
                  style={{ borderLeftColor: nodeCategories[node.category]?.color || '#666' }}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-semibold">{node.label}</div>
                      <div className="text-xs text-gray-500 mb-2">{node.id}</div>
                    </div>
                    <span className="text-xl">{nodeCategories[node.category]?.icon}</span>
                  </div>
                  <p className="text-sm text-gray-400">{node.desc}</p>
                  {selectedNode?.id === node.id && (
                    <div className="mt-3 pt-3 border-t border-gray-700">
                      <div className="text-xs font-semibold text-gray-400 mb-1">CATEGORY</div>
                      <div className="text-sm" style={{ color: nodeCategories[node.category]?.color }}>
                        {node.category.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Relationships View */}
        {viewMode === 'relationships' && (
          <div className="space-y-4">
            <p className="text-gray-400 mb-4">Key relationship patterns in the ontology:</p>
            <div className="grid gap-4">
              {keyRelationships.map((rel, idx) => (
                <div key={idx} className="bg-gray-800 rounded-lg p-4 flex items-center gap-4">
                  <div className="bg-blue-500/20 text-blue-400 px-3 py-1.5 rounded-lg font-medium min-w-max">
                    {rel.from}
                  </div>
                  <div className="flex-1 flex items-center">
                    <div className="flex-1 h-0.5 bg-gray-600"></div>
                    <div className="px-3 py-1 bg-gray-700 rounded text-sm text-gray-300 mx-2">
                      {rel.label}
                    </div>
                    <div className="flex-1 h-0.5 bg-gray-600"></div>
                    <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="bg-green-500/20 text-green-400 px-3 py-1.5 rounded-lg font-medium min-w-max">
                    {rel.to}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-gray-800 rounded-lg p-6">
              <h3 className="font-semibold mb-4">Edge Type Distribution</h3>
              <div className="space-y-3">
                {[
                  { type: 'Legal Relationship', count: 57, color: '#EC4899' },
                  { type: 'Documentary', count: 15, color: '#F59E0B' },
                  { type: 'Governance', count: 15, color: '#8B5CF6' },
                  { type: 'Transactional', count: 10, color: '#EF4444' },
                  { type: 'Ownership', count: 10, color: '#10B981' },
                  { type: 'Structural', count: 8, color: '#3B82F6' }
                ].map(edge => (
                  <div key={edge.type} className="flex items-center gap-3">
                    <div className="w-32 text-sm text-gray-400">{edge.type}</div>
                    <div className="flex-1 bg-gray-700 rounded-full h-3">
                      <div
                        className="h-3 rounded-full transition-all"
                        style={{
                          width: `${(edge.count / 57) * 100}%`,
                          backgroundColor: edge.color
                        }}
                      ></div>
                    </div>
                    <div className="w-8 text-right text-sm">{edge.count}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-gray-700 text-center text-gray-500 text-sm">
          <p>Commercial Law Ontology v1.0.0 | 66 Nodes | 115 Edges | Jurisdiction-Agnostic</p>
        </div>
      </div>
    </div>
  );
};

export default OntologyVisualization;
