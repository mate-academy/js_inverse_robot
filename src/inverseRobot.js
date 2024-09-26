'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const invers = {};
  const keys = Object.keys(robot);
  const val = Object.values(robot);

  for (let i = 0; i < keys.length; i++) {
    if (invers.hasOwnProperty([val[i]])) {
      return null;
    }
    invers[val[i]] = keys[i];
  }

  return invers;
}

module.exports = inverseRobot;
