#include "../../../firmware/app/state_machine.h"
#include <cassert>
#include <cstdint>
#include <cstddef>
struct Cue { uint64_t first, end; unsigned id; };
// Ranges use the same decoded sample clock as DMA completion.
// Caller owns immutable storage and verifies content before binding.
class Sync {
 const Cue *table=nullptr;
 size_t count=0;
 public:
 AppState state=AppState::Boot;
 bool bind(const Cue* t,size_t n,bool verified){
   state=AppState::ErrorSafe;
   if(!verified||!t||!n)return false;
   for(size_t i=0;i<n;i++)
     if(!t[i].id||t[i].first>=t[i].end||(i&&t[i-1].end>t[i].first))return false;
   table=t; count=n; state=AppState::Ready; return true;
 }
 unsigned at(uint64_t sample) const {
   if(state!=AppState::Playing&&state!=AppState::Paused)return 0;
   size_t l=0,h=count;
   while(l<h){size_t m=l+(h-l)/2;
     if(table[m].end<=sample)l=m+1;else h=m;}
   return l<count&&table[l].first<=sample?table[l].id:0;
 }
};
#ifdef SELF_TEST
int main(){
 Sync s; Cue c[]={{0,48000,1},{48000,96000,2},{97000,99000,3}};
 assert(!s.bind(c,3,false));assert(s.bind(c,3,true));assert(!s.at(0));
 s.state=AppState::Playing;
 assert(s.at(47999)==1&&s.at(48000)==2&&s.at(96000)==0);
 assert(s.at(97999)==3&&s.at(UINT64_MAX)==0&&s.at(0)==1);
 s.state=AppState::Paused; assert(s.at(48001)==2);
 c[1].first--;assert(!s.bind(c,3,true)&&!s.at(0));
}
#endif
