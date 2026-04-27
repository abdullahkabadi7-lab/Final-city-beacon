import React from 'react';
import { useIssueStore } from '@/store/issueStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, ArrowUp, Zap, Target, CheckCircle2, AlertTriangle, AlertCircle } from 'lucide-react';

const LeaderboardPage = () => {
  const users = useIssueStore((state) => state.users);
  const sortedUsers = [...users].sort((a, b) => b.score - a.score);

  const scoringRules = [
    {
      title: 'Report an Issue',
      description: 'Submit a traffic or infrastructure problem with location and details',
      points: '+10',
      bonus: '(after approval)',
      icon: <AlertCircle className="w-5 h-5 text-blue-500" />,
    },
    {
      title: 'Issue Resolved',
      description: 'When your reported issue is fixed by authorities',
      points: '+50',
      icon: <CheckCircle2 className="w-5 h-5 text-green-500" />,
    },
    {
      title: 'Accurate Report Bonus',
      description: 'Clear description, correct category, and useful image',
      points: '+5',
      icon: <Target className="w-5 h-5 text-purple-500" />,
    },
    {
      title: 'Helpful Report',
      description: 'Other users mark your report as helpful',
      points: '+2',
      bonus: 'per upvote',
      icon: <ArrowUp className="w-5 h-5 text-orange-500" />,
    },
    {
      title: 'First Reporter Bonus',
      description: 'Be the first to report a new issue',
      points: '+10',
      icon: <Zap className="w-5 h-5 text-yellow-500" />,
    },
    {
      title: 'Daily Activity',
      description: 'Report at least one issue in a day',
      points: '+5',
      bonus: '(max once per day)',
      icon: <Zap className="w-5 h-5 text-red-500" />,
    },
  ];

  const penalties = [
    {
      title: 'Fake / Spam Report',
      points: '-20',
      icon: <AlertTriangle className="w-5 h-5 text-destructive" />,
    },
    {
      title: 'Duplicate Report',
      points: '0',
      icon: <AlertTriangle className="w-5 h-5 text-muted-foreground" />,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Leaderboard Section */}
        <div className="flex-1">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-2xl font-bold flex items-center gap-2">
                <Trophy className="w-6 h-6 text-yellow-500" />
                City Leaderboard
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mt-4 space-y-4">
                {sortedUsers.map((user, index) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        index === 0 ? 'bg-yellow-500 text-white' : 
                        index === 1 ? 'bg-slate-300 text-slate-700' :
                        index === 2 ? 'bg-amber-600 text-white' : 'bg-muted text-muted-foreground'
                      }`}>
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-semibold">{user.name}</p>
                        <p className="text-sm text-muted-foreground">Active Citizen</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-primary">{user.score}</p>
                      <p className="text-xs text-muted-foreground">Points</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Scoring Rules Section */}
        <div className="w-full md:w-80 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                💡 HOW TO EARN POINTS
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {scoringRules.map((rule, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center gap-2">
                    {rule.icon}
                    <span className="font-semibold text-sm">{rule.title}</span>
                    <span className="ml-auto font-bold text-primary">{rule.points}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-tight">
                    {rule.description} {rule.bonus && <span className="italic">{rule.bonus}</span>}
                  </p>
                </div>
              ))}

              <div className="pt-4 border-t">
                <h4 className="text-sm font-bold flex items-center gap-2 mb-3 text-destructive">
                   ❌ PENALTIES
                </h4>
                <div className="space-y-3">
                  {penalties.map((penalty, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {penalty.icon}
                        <span className="text-sm font-medium">{penalty.title}</span>
                      </div>
                      <span className="font-bold text-destructive">{penalty.points}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardPage;
