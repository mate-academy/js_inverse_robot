'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const answer = {};

  for (const value in robot) {
    for (const key in answer) {
      if (key === robot[value]) {
        return null;
      }
    }
    answer[robot[value]] = value;
  }

  return answer;
}

module.exports = inverseRobot;
