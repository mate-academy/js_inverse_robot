'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const rightOrderedRobot = {};
  
  for(const value in robot) {
    
    if(robot[value] in rightOrderedRobot) {
      return null
    }

    rightOrderedRobot[robot[value]] = value
  }

  return rightOrderedRobot
}

module.exports = inverseRobot;
